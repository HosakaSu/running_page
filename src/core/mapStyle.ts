import { useEffect, useMemo, useState } from 'react';
import {
  COLOR_PALETTES,
  type ColorPaletteId,
  type MapThemePalette,
} from './colorPalette';

interface StyleLayer {
  id: string;
  type: string;
  layout?: Record<string, unknown>;
  paint?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface BrandStyleSpec {
  version: 8;
  sources: Record<string, unknown>;
  layers: StyleLayer[];
  [key: string]: unknown;
}

const BASE_STYLE_URLS = {
  dark: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
  light: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
} as const;

const rawStylePromises = new Map<string, Promise<BrandStyleSpec>>();
const rawResolvedStyles = new Map<string, BrandStyleSpec>();
const builtStyleCache = new Map<string, BrandStyleSpec>();

function buildBrandStyle(
  raw: BrandStyleSpec,
  p: MapThemePalette
): BrandStyleSpec {
  const spec = structuredClone(raw);
  const layers: StyleLayer[] = [];

  for (const layer of spec.layers) {
    const id = layer.id;
    const paint: Record<string, unknown> = { ...(layer.paint ?? {}) };
    const layout: Record<string, unknown> = { ...(layer.layout ?? {}) };

    if (layer.type === 'background') {
      paint['background-color'] = p.bg;
      paint['background-opacity'] = 1;
    } else if (layer.type === 'fill') {
      if (id === 'water') {
        paint['fill-color'] = p.water;
        paint['fill-opacity'] = 1;
      } else if (id === 'water_shadow') {
        paint['fill-color'] = 'transparent';
        layout.visibility = 'none';
      } else if (id === 'building' || id === 'building-top') {
        paint['fill-color'] = p.building;
        paint['fill-outline-color'] = p.buildingOutline;
      } else {
        paint['fill-color'] = p.bg;
        paint['fill-opacity'] = 1;
      }
    } else if (layer.type === 'line') {
      paint['line-opacity'] = 1;
      if (id === 'waterway') {
        paint['line-color'] = p.water;
      } else if (id.startsWith('boundary_')) {
        paint['line-color'] = id.startsWith('boundary_country')
          ? p.borderStrong
          : p.borderWeak;
        paint['line-opacity'] = 0.75;
      } else if (id.startsWith('aeroway')) {
        paint['line-color'] = p.aeroway;
      } else if (id.includes('rail')) {
        paint['line-color'] = id.includes('dash') ? p.railDash : p.rail;
      } else if (id.startsWith('tunnel_')) {
        paint['line-color'] = id.endsWith('_case')
          ? p.tunnelCase
          : p.tunnelFill;
      } else if (id.includes('_case')) {
        const major = /mot|trunk|pri/.test(id);
        paint['line-color'] = major ? p.caseMajor : p.caseMinor;
      } else if (/mot|trunk|pri/.test(id)) {
        paint['line-color'] = p.roadMajor;
      } else if (id.includes('sec')) {
        paint['line-color'] = p.roadMid;
      } else if (id.includes('path')) {
        paint['line-color'] = p.roadPath;
      } else if (id.includes('service')) {
        paint['line-color'] = p.roadService;
      } else {
        paint['line-color'] = p.roadMinor;
      }
    } else if (layer.type === 'symbol') {
      if (id === 'housenumber') {
        layout.visibility = 'none';
      } else if (!layout['icon-image'] || layout['text-field']) {
        layout['text-field'] = [
          'coalesce',
          ['get', 'name:zh'],
          ['get', 'name:zh-Hans'],
          ['get', 'name'],
        ];
      }

      let color = p.labelSecondary;
      if (id.startsWith('water')) {
        color = p.labelWater;
      } else if (id.startsWith('roadname')) {
        color = p.labelRoad;
      } else if (id.startsWith('poi_')) {
        color = p.labelPoi;
      } else if (id.startsWith('place_')) {
        if (/city|town|capital/.test(id)) color = p.labelPrimary;
        else if (/country|continent/.test(id)) color = p.labelCountry;
        else color = p.labelSecondary;
      }

      paint['text-color'] = color;
      paint['text-halo-color'] = p.halo;
      paint['text-halo-width'] = 1.2;
      paint['text-halo-blur'] = 0.5;
    }

    layers.push({ ...layer, layout, paint });
  }

  return { ...spec, layers };
}

export function fallbackBrandMapStyle(
  dark: boolean,
  paletteId: ColorPaletteId = 'midnight'
): BrandStyleSpec {
  const paletteDef = COLOR_PALETTES[paletteId] ?? COLOR_PALETTES.midnight;
  const mapPalette = dark ? paletteDef.mapDark : paletteDef.mapLight;
  return {
    version: 8,
    sources: {},
    layers: [
      {
        id: 'background',
        type: 'background',
        paint: { 'background-color': mapPalette.bg },
      },
    ],
  };
}

// MapLibre needs HTTP URLs for resources inside a Mapbox style as well.
function resolveMapboxResources(style: BrandStyleSpec, url: string) {
  const { origin, search } = new URL(url);
  if (
    typeof style.sprite === 'string' &&
    style.sprite.startsWith('mapbox://sprites/')
  ) {
    style.sprite = `${origin}/styles/v1/${style.sprite.slice('mapbox://sprites/'.length)}/sprite${search}`;
  }
  if (
    typeof style.glyphs === 'string' &&
    style.glyphs.startsWith('mapbox://fonts/')
  ) {
    style.glyphs = `${origin}/fonts/v1/${style.glyphs.slice('mapbox://fonts/'.length)}${search}`;
  }
  for (const source of Object.values(style.sources) as { url?: string }[]) {
    if (source.url?.startsWith('mapbox://')) {
      const tileset = source.url.slice('mapbox://'.length);
      source.url = `${origin}/v4/${tileset}.json${search}&secure`;
    }
  }
}

function loadRawStyle(url: string): Promise<BrandStyleSpec> {
  const pending = rawStylePromises.get(url);
  if (pending) return pending;

  const request = (async () => {
    let lastError: unknown;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Map style HTTP ${response.status}`);
        }
        const raw = (await response.json()) as BrandStyleSpec;
        if (raw.version !== 8 || !raw.sources || !Array.isArray(raw.layers)) {
          throw new Error('Invalid map style');
        }
        if (url.startsWith('https://api.mapbox.com/styles/v1/')) {
          resolveMapboxResources(raw, url);
        }
        return raw;
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError;
  })();

  rawStylePromises.set(url, request);
  request.then(
    (style) => {
      if (rawStylePromises.get(url) === request)
        rawResolvedStyles.set(url, style);
    },
    () => {
      if (rawStylePromises.get(url) === request) rawStylePromises.delete(url);
    }
  );
  return request;
}

function getThemedStyle(
  raw: BrandStyleSpec,
  url: string,
  dark: boolean,
  paletteId: ColorPaletteId
): BrandStyleSpec {
  // Only the built-in CARTO styles use the layer IDs in our palette.
  if (url !== BASE_STYLE_URLS.dark && url !== BASE_STYLE_URLS.light) {
    return raw;
  }
  const cacheKey = `${url}:${paletteId}:${dark ? 'dark' : 'light'}`;
  const cached = builtStyleCache.get(cacheKey);
  if (cached) return cached;
  const paletteDef = COLOR_PALETTES[paletteId] ?? COLOR_PALETTES.midnight;
  const built = buildBrandStyle(
    raw,
    dark ? paletteDef.mapDark : paletteDef.mapLight
  );
  builtStyleCache.set(cacheKey, built);
  return built;
}

export async function loadBrandMapStyle(
  url: string,
  paletteId: ColorPaletteId = 'midnight'
): Promise<BrandStyleSpec> {
  const raw = await loadRawStyle(url);
  return getThemedStyle(raw, url, url === BASE_STYLE_URLS.dark, paletteId);
}

export function useBrandMapStyle(
  dark: boolean,
  url: string = BASE_STYLE_URLS[dark ? 'dark' : 'light'],
  paletteId: ColorPaletteId = 'midnight'
) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{
    url: string;
    raw: BrandStyleSpec | null;
    error: Error | null;
  } | null>(null);

  useEffect(() => {
    let active = true;
    loadRawStyle(url).then(
      (raw) => {
        if (active) setResult({ url, raw, error: null });
      },
      (error) => {
        if (active) setResult({ url, raw: null, error });
      }
    );
    return () => {
      active = false;
    };
  }, [url, attempt]);

  function retry() {
    rawStylePromises.delete(url);
    rawResolvedStyles.delete(url);
    for (const key of builtStyleCache.keys()) {
      if (key.startsWith(`${url}:`)) builtStyleCache.delete(key);
    }
    setResult(null);
    setAttempt((value) => value + 1);
  }

  const raw =
    result?.url === url ? result.raw : (rawResolvedStyles.get(url) ?? null);

  const style = useMemo(
    () => (raw ? getThemedStyle(raw, url, dark, paletteId) : null),
    [raw, url, dark, paletteId]
  );

  return {
    style,
    error: result?.url === url ? result.error : null,
    retry,
  };
}
