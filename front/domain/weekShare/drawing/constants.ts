import type { EnergyKey } from '../types/share.type';

export const ENERGY_KEYS: readonly EnergyKey[] = ['protein', 'carbs', 'fat'];

// Kilocalories per gram of each macro.
export const KCAL_PER_GRAM: Record<EnergyKey, number> = { protein: 4, carbs: 4, fat: 9 };

export const DONUT_CENTER_X_OFFSET = 190;
export const DONUT_CENTER_Y_OFFSET = 250;
export const DONUT_RADIUS = 180;
export const DONUT_LINE_WIDTH = 44;

export const MACRO_ROWS_GAP_FROM_DONUT = 70;
export const MACRO_ROW_HEIGHT = 96;

export const STAT_TILES_GAP_FROM_DONUT = 90;
export const STAT_TILE_HEIGHT = 130;
export const STAT_TILE_RADIUS = 24;
export const STAT_TILE_INSET = 28;
export const STAT_TILES_GAP = 24;
