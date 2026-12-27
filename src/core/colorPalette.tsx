import {
  createContext,
  use,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { DEFAULT_COLOR_PALETTE } from './config';

export const COLOR_PALETTE_IDS = [
  'midnight',
  'terracotta',
  'aurora',
  'cyber',
] as const;

export type ColorPaletteId = (typeof COLOR_PALETTE_IDS)[number];

export interface MapThemePalette {
  bg: string;
  water: string;
  building: string;
  buildingOutline: string;
  roadMajor: string;
  roadMid: string;
  roadMinor: string;
  roadService: string;
  roadPath: string;
  caseMajor: string;
  caseMinor: string;
  tunnelFill: string;
  tunnelCase: string;
  rail: string;
  railDash: string;
  aeroway: string;
  borderStrong: string;
  borderWeak: string;
  labelPrimary: string;
  labelSecondary: string;
  labelCountry: string;
  labelRoad: string;
  labelWater: string;
  labelPoi: string;
  halo: string;
}

export interface RoutePalette {
  Run: string;
  RunLong: string;
  RunGlow: string;
  Ride: string;
  Walk: string;
  Workout: string;
  Other: string;
}

export interface HeatmapPaletteSet {
  Run: [string, string, string, string];
  Ride: [string, string, string, string];
  Hike: [string, string, string, string];
  Training: [string, string, string, string];
}

export interface ColorPaletteDefinition {
  id: ColorPaletteId;
  labelZh: string;
  labelEn: string;
  descZh: string;
  descEn: string;
  swatchDark: [string, string, string];
  swatchLight: [string, string, string];
  streakDark: { flame: string; runDay: string; otherDay: string };
  streakLight: { flame: string; runDay: string; otherDay: string };
  heatmapDark: HeatmapPaletteSet;
  heatmapLight: HeatmapPaletteSet;
  routeDark: RoutePalette;
  routeLight: RoutePalette;
  mapDark: MapThemePalette;
  mapLight: MapThemePalette;
}

export const COLOR_PALETTES: Record<ColorPaletteId, ColorPaletteDefinition> = {
  midnight: {
    id: 'midnight',
    labelZh: '星夜海风',
    labelEn: 'Midnight Tide',
    descZh: '深海夜跑 · 荧光青与暮色珊瑚',
    descEn: 'Coastal night run · Bioluminescent teal & coral',
    swatchDark: ['#0a101a', '#2dd4bf', '#ff6b4a'],
    swatchLight: ['#f2f6fa', '#0d7490', '#e05336'],
    streakDark: {
      flame: '#ff6b4a',
      runDay: '#14b8a6',
      otherDay: '#38bdf8',
    },
    streakLight: {
      flame: '#e05336',
      runDay: '#0d7490',
      otherDay: '#3b82f6',
    },
    heatmapDark: {
      Run: ['#134e5e', '#0d8a8a', '#2dd4bf', '#99f6e4'],
      Ride: ['#1e3a5f', '#2563eb', '#60a5fa', '#bfdbfe'],
      Hike: ['#14532d', '#16a34a', '#4ade80', '#bbf7d0'],
      Training: ['#6b213a', '#be185d', '#f472b6', '#fbcfe8'],
    },
    heatmapLight: {
      Run: ['#ccecf0', '#76c7d4', '#1f95a8', '#0c5c72'],
      Ride: ['#d3e3f5', '#8ab4e3', '#3b7ec2', '#1d4c85'],
      Hike: ['#d4ebdc', '#88c9a1', '#3b9b64', '#1d633c'],
      Training: ['#f5d9e2', '#e499b2', '#c25178', '#832346'],
    },
    routeDark: {
      Run: '#ff6b4a',
      RunLong: '#2dd4bf',
      RunGlow: 'rgba(255, 107, 74, 0.35)',
      Ride: '#38bdf8',
      Walk: '#34d399',
      Workout: '#a78bfa',
      Other: '#2dd4bf',
    },
    routeLight: {
      Run: '#d94d2f',
      RunLong: '#0c5c72',
      RunGlow: 'rgba(217, 77, 47, 0.18)',
      Ride: '#2563eb',
      Walk: '#15803d',
      Workout: '#7c3aed',
      Other: '#0d7490',
    },
    mapDark: {
      bg: '#0b121e',
      water: '#0f1f33',
      building: '#111d2f',
      buildingOutline: '#0d1624',
      roadMajor: '#243a56',
      roadMid: '#1c2f47',
      roadMinor: '#16253a',
      roadService: '#132033',
      roadPath: '#142234',
      caseMajor: '#0f1b2b',
      caseMinor: '#0c1624',
      tunnelFill: '#17273c',
      tunnelCase: '#0b121e',
      rail: '#1b2d44',
      railDash: '#122033',
      aeroway: '#132236',
      borderStrong: '#2c4463',
      borderWeak: '#1a2c44',
      labelPrimary: '#b8cce2',
      labelSecondary: '#86a0be',
      labelCountry: '#5f7b9c',
      labelRoad: '#5c7593',
      labelWater: '#4a6b8c',
      labelPoi: '#526a85',
      halo: 'rgba(11, 18, 30, 0.9)',
    },
    mapLight: {
      bg: '#f2f6fa',
      water: '#d9e8f5',
      building: '#e6edf5',
      buildingOutline: '#dce6f0',
      roadMajor: '#ffffff',
      roadMid: '#ffffff',
      roadMinor: '#ffffff',
      roadService: '#fafcff',
      roadPath: '#e7eef6',
      caseMajor: '#cfdce9',
      caseMinor: '#dbe5f0',
      tunnelFill: '#edf3f8',
      tunnelCase: '#f2f6fa',
      rail: '#c4d3e3',
      railDash: '#b5c7da',
      aeroway: '#e2ebf4',
      borderStrong: '#b2c6da',
      borderWeak: '#d2dfec',
      labelPrimary: '#1e354d',
      labelSecondary: '#47627d',
      labelCountry: '#6e89a3',
      labelRoad: '#768ea6',
      labelWater: '#5882a6',
      labelPoi: '#7d94ab',
      halo: '#f2f6fa',
    },
  },
  terracotta: {
    id: 'terracotta',
    labelZh: '暮色跑道',
    labelEn: 'Tracksmith Dusk',
    descZh: '塑胶跑道 · 暖金与陶土赤红',
    descEn: 'Clay track · Golden hour sand & terracotta',
    swatchDark: ['#14100e', '#f0b37e', '#ea5b3c'],
    swatchLight: ['#f7f3ec', '#b44428', '#2c6a52'],
    streakDark: {
      flame: '#ea5b3c',
      runDay: '#e8985e',
      otherDay: '#94a3b8',
    },
    streakLight: {
      flame: '#b44428',
      runDay: '#c75a35',
      otherDay: '#2c6a52',
    },
    heatmapDark: {
      Run: ['#52281a', '#8c3d23', '#cf6536', '#f4b882'],
      Ride: ['#1e3f35', '#2a6f59', '#49a684', '#9be2c4'],
      Hike: ['#3b3a1c', '#737027', '#aba63e', '#e2dc78'],
      Training: ['#4c243b', '#873862', '#c45b91', '#f0a6ca'],
    },
    heatmapLight: {
      Run: ['#f3d6c4', '#e39e79', '#c76138', '#8c2f17'],
      Ride: ['#cfe5dc', '#88bfa9', '#438d72', '#1f5944'],
      Hike: ['#e9e5c6', '#c8be79', '#998e3a', '#635b1c'],
      Training: ['#edd6e2', '#d297b5', '#a95580', '#70274c'],
    },
    routeDark: {
      Run: '#f07449',
      RunLong: '#f6c88a',
      RunGlow: 'rgba(240, 116, 73, 0.35)',
      Ride: '#52b788',
      Walk: '#d4a373',
      Workout: '#e9c46a',
      Other: '#f0b37e',
    },
    routeLight: {
      Run: '#b84326',
      RunLong: '#7c2411',
      RunGlow: 'rgba(184, 67, 38, 0.18)',
      Ride: '#2c6a52',
      Walk: '#8d6e4c',
      Workout: '#a36b2c',
      Other: '#b44428',
    },
    mapDark: {
      bg: '#16110e',
      water: '#1e1916',
      building: '#1f1814',
      buildingOutline: '#17120f',
      roadMajor: '#42332a',
      roadMid: '#352922',
      roadMinor: '#2a201b',
      roadService: '#231b17',
      roadPath: '#221a16',
      caseMajor: '#1c1511',
      caseMinor: '#17120f',
      tunnelFill: '#281f1a',
      tunnelCase: '#16110e',
      rail: '#2d231d',
      railDash: '#211915',
      aeroway: '#221a16',
      borderStrong: '#4a3a30',
      borderWeak: '#312620',
      labelPrimary: '#d7c6b8',
      labelSecondary: '#a99585',
      labelCountry: '#7f6d60',
      labelRoad: '#79675a',
      labelWater: '#6d625a',
      labelPoi: '#706055',
      halo: 'rgba(22, 17, 14, 0.9)',
    },
    mapLight: {
      bg: '#f7f3ec',
      water: '#e5e0d7',
      building: '#ece6dc',
      buildingOutline: '#e2dad0',
      roadMajor: '#fffdf9',
      roadMid: '#fffdf9',
      roadMinor: '#fffdf9',
      roadService: '#faf7f1',
      roadPath: '#eae4da',
      caseMajor: '#ddd4c6',
      caseMinor: '#e5ddd1',
      tunnelFill: '#f1ece4',
      tunnelCase: '#f7f3ec',
      rail: '#cfc4b5',
      railDash: '#c2b5a4',
      aeroway: '#eae3d9',
      borderStrong: '#c5b7a5',
      borderWeak: '#dfd5c8',
      labelPrimary: '#3c2e24',
      labelSecondary: '#665548',
      labelCountry: '#8f7d6f',
      labelRoad: '#948375',
      labelWater: '#877f76',
      labelPoi: '#94857a',
      halo: '#f7f3ec',
    },
  },
  aurora: {
    id: 'aurora',
    labelZh: '极光冰原',
    labelEn: 'Nordic Aurora',
    descZh: '高纬夜空 · 极光紫与冰川绿',
    descEn: 'Alpine twilight · Aurora iris & glacier mint',
    swatchDark: ['#0c0e1a', '#a78bfa', '#34d399'],
    swatchLight: ['#f4f5fb', '#5b46e5', '#059669'],
    streakDark: {
      flame: '#34d399',
      runDay: '#8b5cf6',
      otherDay: '#38bdf8',
    },
    streakLight: {
      flame: '#059669',
      runDay: '#5b46e5',
      otherDay: '#0ea5e9',
    },
    heatmapDark: {
      Run: ['#2d1d5a', '#5b39a8', '#8b5cf6', '#c4b5fd'],
      Ride: ['#12453b', '#0d9488', '#34d399', '#a7f3d0'],
      Hike: ['#1e3a5f', '#2563eb', '#60a5fa', '#bfdbfe'],
      Training: ['#5e1d44', '#be185d', '#f472b6', '#fbcfe8'],
    },
    heatmapLight: {
      Run: ['#e1dcfb', '#b4a5f6', '#7b61eb', '#4c34ba'],
      Ride: ['#cdeee0', '#7fd4b3', '#23a679', '#0a6c4c'],
      Hike: ['#d4e3f8', '#88b1ea', '#3a78d1', '#1c4a94'],
      Training: ['#f6d9e9', '#e298c2', '#bd4e8e', '#7e2258'],
    },
    routeDark: {
      Run: '#34d399',
      RunLong: '#c084fc',
      RunGlow: 'rgba(52, 211, 153, 0.35)',
      Ride: '#60a5fa',
      Walk: '#a78bfa',
      Workout: '#f472b6',
      Other: '#34d399',
    },
    routeLight: {
      Run: '#5b46e5',
      RunLong: '#047857',
      RunGlow: 'rgba(91, 70, 229, 0.18)',
      Ride: '#2563eb',
      Walk: '#059669',
      Workout: '#db2777',
      Other: '#5b46e5',
    },
    mapDark: {
      bg: '#0d0f1c',
      water: '#13182e',
      building: '#14172b',
      buildingOutline: '#0f1122',
      roadMajor: '#2d3257',
      roadMid: '#232746',
      roadMinor: '#1b1f38',
      roadService: '#171b30',
      roadPath: '#181c32',
      caseMajor: '#121528',
      caseMinor: '#0f1221',
      tunnelFill: '#1d213c',
      tunnelCase: '#0d0f1c',
      rail: '#242847',
      railDash: '#191d36',
      aeroway: '#191d35',
      borderStrong: '#383e69',
      borderWeak: '#232847',
      labelPrimary: '#c6c9ea',
      labelSecondary: '#949ac4',
      labelCountry: '#6b729c',
      labelRoad: '#686e96',
      labelWater: '#586294',
      labelPoi: '#60668c',
      halo: 'rgba(13, 15, 28, 0.9)',
    },
    mapLight: {
      bg: '#f4f5fb',
      water: '#e0e5f5',
      building: '#e8eaf5',
      buildingOutline: '#dfe2f0',
      roadMajor: '#ffffff',
      roadMid: '#ffffff',
      roadMinor: '#ffffff',
      roadService: '#fbfbfe',
      roadPath: '#eaecf6',
      caseMajor: '#d5d9eb',
      caseMinor: '#e0e3f2',
      tunnelFill: '#eff1f9',
      tunnelCase: '#f4f5fb',
      rail: '#c7cce3',
      railDash: '#b9bfda',
      aeroway: '#e4e7f4',
      borderStrong: '#b8bfd9',
      borderWeak: '#d6daec',
      labelPrimary: '#242947',
      labelSecondary: '#51587a',
      labelCountry: '#7a81a3',
      labelRoad: '#8087a6',
      labelWater: '#6975a3',
      labelPoi: '#848aa8',
      halo: '#f4f5fb',
    },
  },
  cyber: {
    id: 'cyber',
    labelZh: '暗夜荧光',
    labelEn: 'Volt Kinetic',
    descZh: '竞速碳黑 · 霓虹黄绿与信号橙',
    descEn: 'Carbon matte · Electric volt & signal orange',
    swatchDark: ['#101214', '#d4ff1a', '#ff6a1a'],
    swatchLight: ['#f3f4f2', '#1e3a5f', '#ea580c'],
    streakDark: {
      flame: '#ff6a1a',
      runDay: '#ff6a1a',
      otherDay: '#d4ff1a',
    },
    streakLight: {
      flame: '#ea580c',
      runDay: '#1e3a5f',
      otherDay: '#526b82',
    },
    heatmapDark: {
      Run: ['#3b4610', '#6d8216', '#a4c418', '#d4ff1a'],
      Ride: ['#1e3a5f', '#2563eb', '#60a5fa', '#bfdbfe'],
      Hike: ['#14532d', '#16a34a', '#4ade80', '#bbf7d0'],
      Training: ['#6b2710', '#c2410c', '#fb923c', '#fed7aa'],
    },
    heatmapLight: {
      Run: ['#d2e2ee', '#8ab0cb', '#3c77a3', '#163d61'],
      Ride: ['#d3e2ee', '#8ab0ca', '#467ea2', '#234f70'],
      Hike: ['#d6e5dc', '#94bba5', '#578e73', '#2e5c46'],
      Training: ['#fde0cc', '#f9ae7b', '#eb7429', '#b54608'],
    },
    routeDark: {
      Run: '#ff6a1a',
      RunLong: '#d4ff1a',
      RunGlow: 'rgba(255, 106, 26, 0.35)',
      Ride: '#38bdf8',
      Walk: '#22c55e',
      Workout: '#d4ff1a',
      Other: '#4dd2ff',
    },
    routeLight: {
      Run: '#1e3a5f',
      RunLong: '#ea580c',
      RunGlow: 'rgba(30, 58, 95, 0.16)',
      Ride: '#467ea2',
      Walk: '#4d8a6d',
      Workout: '#64748b',
      Other: '#64748b',
    },
    mapDark: {
      bg: '#111315',
      water: '#1a1e22',
      building: '#191c20',
      buildingOutline: '#131619',
      roadMajor: '#383e45',
      roadMid: '#2e333a',
      roadMinor: '#24292e',
      roadService: '#1f2328',
      roadPath: '#1d2126',
      caseMajor: '#181b1f',
      caseMinor: '#14171a',
      tunnelFill: '#22262b',
      tunnelCase: '#111315',
      rail: '#24292e',
      railDash: '#1b1f24',
      aeroway: '#1d2126',
      borderStrong: '#3b424a',
      borderWeak: '#262b31',
      labelPrimary: '#bfc6ce',
      labelSecondary: '#939ba4',
      labelCountry: '#6f7780',
      labelRoad: '#6a727a',
      labelWater: '#555e68',
      labelPoi: '#5e6670',
      halo: 'rgba(17, 19, 21, 0.9)',
    },
    mapLight: {
      bg: '#f3f4f2',
      water: '#e3e7e5',
      building: '#e9ebe8',
      buildingOutline: '#e1e4e0',
      roadMajor: '#ffffff',
      roadMid: '#ffffff',
      roadMinor: '#ffffff',
      roadService: '#fafbf9',
      roadPath: '#eceee9',
      caseMajor: '#d8dcd6',
      caseMinor: '#e1e4df',
      tunnelFill: '#eff1ee',
      tunnelCase: '#f3f4f2',
      rail: '#ccd1ca',
      railDash: '#c0c5be',
      aeroway: '#e6e9e4',
      borderStrong: '#c0c6be',
      borderWeak: '#d9ddd8',
      labelPrimary: '#303633',
      labelSecondary: '#58605c',
      labelCountry: '#838b86',
      labelRoad: '#88908b',
      labelWater: '#7f8985',
      labelPoi: '#8a928d',
      halo: '#f3f4f2',
    },
  },
};

export const COLOR_PALETTE_LIST: ColorPaletteDefinition[] =
  COLOR_PALETTE_IDS.map((id) => COLOR_PALETTES[id]);

const STORAGE_KEY = 'color-palette';

export function isColorPaletteId(value: unknown): value is ColorPaletteId {
  return (
    typeof value === 'string' &&
    (COLOR_PALETTE_IDS as readonly string[]).includes(value)
  );
}

function resolvePalette(fallback: ColorPaletteId): ColorPaletteId {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('palette');
    if (isColorPaletteId(fromUrl)) return fromUrl;
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isColorPaletteId(stored)) return stored;
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return fallback;
}

function applyPalette(palette: ColorPaletteId) {
  document.documentElement.setAttribute('data-palette', palette);
}

type ColorPaletteContextValue = {
  palette: ColorPaletteId;
  paletteDef: ColorPaletteDefinition;
  setPalette: (next: ColorPaletteId) => void;
};

const ColorPaletteContext = createContext<ColorPaletteContextValue | null>(
  null
);

export function ColorPaletteProvider({ children }: { children: ReactNode }) {
  const defaultPalette: ColorPaletteId = isColorPaletteId(DEFAULT_COLOR_PALETTE)
    ? DEFAULT_COLOR_PALETTE
    : 'midnight';

  const [palette, setPalette] = useState<ColorPaletteId>(() =>
    resolvePalette(defaultPalette)
  );

  useEffect(() => {
    applyPalette(palette);
  }, [palette]);

  const value = useMemo<ColorPaletteContextValue>(
    () => ({
      palette,
      paletteDef: COLOR_PALETTES[palette],
      setPalette: (next: ColorPaletteId) => {
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // Ignore storage errors
        }
        setPalette(next);
      },
    }),
    [palette]
  );

  return <ColorPaletteContext value={value}>{children}</ColorPaletteContext>;
}

export function useColorPalette() {
  const ctx = use(ColorPaletteContext);
  if (!ctx) {
    throw new Error('useColorPalette must be used within ColorPaletteProvider');
  }
  return ctx;
}
