import type { ComputedRef, Ref } from 'vue';
import type { FoodQuantity } from '../../menu/types/food.type';
import type { Macros } from '../../menu/types/macros.type';
import type { RecipeSlot } from '../../menu/types/recipe.type';

// One line of the ingredient list: the food may not be picked yet.
export type IngredientRow = { foodId: string | undefined; grams: number };

// Everything the recipe dialog draws and does, so the dialog itself only draws.
export type RecipeFormState = {
  isEditing: ComputedRef<boolean>;
  name: Ref<string>;
  slot: Ref<RecipeSlot>;
  rows: Ref<IngredientRow[]>;
  steps: Ref<string[]>;
  prepMinutes: Ref<number>;
  batch: Ref<boolean>;
  isSaving: Ref<boolean>;
  saveFailed: Ref<boolean>;
  slotItems: ComputedRef<SelectItem<RecipeSlot>[]>;
  quantities: ComputedRef<FoodQuantity[]>;
  macros: ComputedRef<Macros>;
  isValid: ComputedRef<boolean>;
  submit: () => Promise<void>;
};
