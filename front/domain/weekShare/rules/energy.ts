import { KCAL_PER_GRAM } from '../drawing/constants';
import type { EnergyKey } from '../types/share.type';

// Energy each macro brings, plus the total (never 0, so it can divide).
export const energyOf = (macros: Macros): Record<EnergyKey, number> & { total: number } => {
  const protein = macros.protein * KCAL_PER_GRAM.protein;
  const carbs = macros.carbs * KCAL_PER_GRAM.carbs;
  const fat = macros.fat * KCAL_PER_GRAM.fat;
  const total = protein + carbs + fat;
  return { protein, carbs, fat, total: total === 0 ? 1 : total };
};
