import { existsSync } from 'node:fs';
import { GlobalFonts } from '@napi-rs/canvas';
import { FONT_CANDIDATES } from './og.constants';

// Register the first candidate that exists under a stable family; fall back to
// the platform default when none is found (e.g. a Linux CI without these fonts).
export const family = (weight: string): string => {
  const label = `OG-${weight}`;
  for (const path of FONT_CANDIDATES[weight] ?? []) {
    if (existsSync(path) && GlobalFonts.registerFromPath(path, label)) return label;
  }
  return 'sans-serif';
};
