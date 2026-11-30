import type { CardPalette } from '../../../infrastructure/ui/canvas/palette.type';

export type WeekShareCardHandle = {
  download: () => Promise<void>;
  shareCard: () => Promise<boolean>;
};

export type WeekShareData = {
  wordmark: string;
  weekLabel: string;
  avgKcal: number;
  kcalUnitLabel: string;
  avgMacros: Macros;
  macroLabels: Record<'protein' | 'carbs' | 'fat', string>;
  totalPrice: number;
  budgetLabel: string;
  recipeCount: number;
  recipesLabel: string;
  footer: string;
};

export type EnergyKey = 'protein' | 'carbs' | 'fat';

// The generic frame is shared with every other card; the weekly card adds the
// macro colours the donut and its legend are drawn in.
export type WeekSharePalette = CardPalette & { energy: Record<EnergyKey, string> };

export type DonutLayout = { centerX: number; centerY: number; radius: number };
