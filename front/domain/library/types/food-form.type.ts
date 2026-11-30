import type { ComputedRef, Ref } from 'vue';
import type { CustomFoodDraft } from '../../customCatalog/types/customCatalog.type';

export type FoodConstraints = {
  maxNameLength: number;
  maxKcal: number;
  maxMacro: number;
  maxPricePerKg: number;
};

// Everything the food dialog draws and does, so the dialog itself only draws.
export type FoodFormState = {
  isEditing: ComputedRef<boolean>;
  draft: Ref<CustomFoodDraft>;
  isSaving: Ref<boolean>;
  saveFailed: Ref<boolean>;
  isValid: ComputedRef<boolean>;
  submit: () => Promise<void>;
};
