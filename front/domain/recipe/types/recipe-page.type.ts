import type { ComputedRef, Ref } from 'vue';

// What the recipe page draws: the recipe, the portion chosen and everything
// weighed for it.
export type RecipePageState = {
  recipe: ComputedRef<Recipe | undefined>;
  variant: ComputedRef<RecipeVariant | undefined>;
  portions: ComputedRef<number>;
  selectedId: Ref<string>;
  isWeek: ComputedRef<boolean>;
  servings: ComputedRef<RecipeServing[]>;
  portionQuantities: ComputedRef<FoodQuantity[]>;
  sharedQuantities: ComputedRef<SharedQuantity[]>;
  stepQuantities: ComputedRef<FoodQuantity[]>;
  portionMacros: ComputedRef<Macros>;
  seasonings: ComputedRef<Seasoning[]>;
  portionItems: ComputedRef<SelectItem[]>;
  portionLabel: (count: number) => string;
  isPersonalised: Ref<boolean>;
  isLoadingEaters: Ref<boolean>;
  hasEatersFailed: Ref<boolean>;
  refreshEaters: () => unknown;
};
