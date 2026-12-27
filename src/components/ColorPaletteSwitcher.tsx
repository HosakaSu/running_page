import { useEffect, useRef, useState } from 'react';
import {
  COLOR_PALETTE_LIST,
  useColorPalette,
  type ColorPaletteId,
} from '../core/colorPalette';
import { useLocale } from '../hooks/useLocale';

interface ColorPaletteSwitcherProps {
  dark: boolean;
}

export function ColorPaletteSwitcher({ dark }: ColorPaletteSwitcherProps) {
  const { palette, paletteDef, setPalette } = useColorPalette();
  const { locale } = useLocale();
  const zh = locale === 'zh';
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const activeSwatch = dark ? paletteDef.swatchDark : paletteDef.swatchLight;
  const triggerLabel = zh
    ? `切换配色方案（当前：${paletteDef.labelZh}）`
    : `Switch color palette (current: ${paletteDef.labelEn})`;

  const handleSelect = (id: ColorPaletteId) => {
    setPalette(id);
    setOpen(false);
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        aria-label={triggerLabel}
        title={triggerLabel}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-8 items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)]/80 px-2 text-xs font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)]/50 hover:bg-[var(--color-card)]"
      >
        <span
          aria-hidden="true"
          className="inline-block h-3.5 w-3.5 shrink-0 rounded-full ring-1 ring-black/15 dark:ring-white/20"
          style={{
            background: `linear-gradient(135deg, ${activeSwatch[1]} 50%, ${activeSwatch[2]} 50%)`,
          }}
        />
        <span className="hidden text-[11px] text-[var(--color-muted)] sm:inline">
          {zh ? paletteDef.labelZh : paletteDef.labelEn}
        </span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label={zh ? '选择主题配色' : 'Choose color palette'}
          className="palette-popover absolute right-0 mt-2 w-64 origin-top-right rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-1.5 shadow-xl"
        >
          <p className="px-2.5 pt-1 pb-1.5 text-[10px] font-semibold tracking-wider text-[var(--color-muted)] uppercase">
            {zh ? '主题配色' : 'Color Theme'}
          </p>
          <div className="space-y-1">
            {COLOR_PALETTE_LIST.map((item) => {
              const isActive = item.id === palette;
              const swatch = dark ? item.swatchDark : item.swatchLight;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isActive}
                  onClick={() => handleSelect(item.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors ${
                    isActive
                      ? 'bg-[var(--color-accent)]/12 text-[var(--color-text)]'
                      : 'text-[var(--color-text)] hover:bg-[var(--color-bg)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 shadow-inner"
                    style={{ backgroundColor: swatch[0] }}
                  >
                    <span className="flex items-center -space-x-1">
                      <span
                        className="h-3 w-3 rounded-full ring-1 ring-black/20"
                        style={{ backgroundColor: swatch[1] }}
                      />
                      <span
                        className="h-3 w-3 rounded-full ring-1 ring-black/20"
                        style={{ backgroundColor: swatch[2] }}
                      />
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 text-xs font-semibold">
                      {zh ? item.labelZh : item.labelEn}
                      {isActive && (
                        <span className="rounded bg-[var(--color-accent)]/20 px-1 py-0.5 text-[9px] font-medium text-[var(--color-accent)]">
                          {zh ? '当前' : 'Active'}
                        </span>
                      )}
                    </span>
                    <span className="mt-0.5 block truncate text-[11px] text-[var(--color-muted)]">
                      {zh ? item.descZh : item.descEn}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
