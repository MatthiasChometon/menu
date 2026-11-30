import type { ComputedRef, Ref, WritableComputedRef } from 'vue';

/** What one dish picker reads off `useDishPicker`. */
export type DishPicker = {
  filter: Ref<DishFilter>;
  hasFilters: ComputedRef<boolean>;
  dishes: ComputedRef<Recipe[]>;
  chosenRecipes: ComputedRef<Recipe[]>;
  count: ComputedRef<number>;
  recommended: Ref<Set<string>>;
  markOf: (recipeId: string) => string;
  preview: Ref<Recipe | undefined>;
  isPreviewOpen: WritableComputedRef<boolean>;
  limits: ComputedRef<{ min: number; max: number }>;
  isComplete: ComputedRef<boolean>;
  isFull: ComputedRef<boolean>;
  isLocked: (recipeId: string) => boolean;
};
