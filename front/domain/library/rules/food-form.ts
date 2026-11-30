import type { CustomFood, CustomFoodDraft } from '../../customCatalog/types/customCatalog.type';
import type { FoodConstraints } from '../types/food-form.type';

export const blankDraft = (): CustomFoodDraft => ({
  name: '',
  kcal: 0,
  protein: 0,
  fat: 0,
  carbs: 0,
  fiber: 0,
  pricePerKg: 0,
});

// The draft a sheet opens with: the food's own values, or a blank sheet.
export const draftOf = (source: CustomFood | undefined): CustomFoodDraft =>
  source === undefined ? blankDraft() : { ...source };

export const isNameValid = (name: string, maxLength: number): boolean => {
  const trimmed = name.trim();
  return trimmed.length > 0 && trimmed.length <= maxLength;
};

export const isMacroValid = (value: number, max: number): boolean => value >= 0 && value <= max;

export const isFoodValid = (draft: CustomFoodDraft, limits: FoodConstraints): boolean =>
  isNameValid(draft.name, limits.maxNameLength) &&
  isMacroValid(draft.kcal, limits.maxKcal) &&
  isMacroValid(draft.protein, limits.maxMacro) &&
  isMacroValid(draft.fat, limits.maxMacro) &&
  isMacroValid(draft.carbs, limits.maxMacro) &&
  isMacroValid(draft.fiber, limits.maxMacro) &&
  isMacroValid(draft.pricePerKg, limits.maxPricePerKg);
