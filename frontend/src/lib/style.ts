import type { CSSProperties } from 'react';

/** Sets the `--accent` custom property, used by cards, chips, ticks and icon tiles. */
export function accent(value: string | undefined): CSSProperties | undefined {
  if (!value) return undefined;
  const v = value.startsWith('var(') || value.startsWith('#') ? value : `var(--${value})`;
  return { '--accent': v } as CSSProperties;
}

/** Initials for a name, e.g. "Akina Mathirajan" → "AM". */
export function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}
