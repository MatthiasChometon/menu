import type { CustomRecipe, CustomRecipeDraft } from '../../customCatalog/types/customCatalog.type';
import type { FoodQuantity } from '../../menu/types/menu.type';
import { RECIPE_FORM_DEFAULTS } from '../constants/recipe-form';
import type { IngredientRow } from '../types/recipe-form.type';

export const blankRow = (): IngredientRow => ({
  foodId: undefined,
  grams: RECIPE_FORM_DEFAULTS.ingredientGrams,
});

// The rows a sheet opens with: the recipe's own, or one empty line to type into.
export const rowsOf = (source: CustomRecipe | undefined): IngredientRow[] =>
  source === undefined
    ? [blankRow()]
    : source.ingredients.map(({ foodId, grams }): IngredientRow => ({ foodId, grams }));

export const stepsOf = (source: CustomRecipe | undefined): string[] =>
  source === undefined ? [''] : [...source.steps];

export const appendedTo = <Item>(items: Item[], item: Item, max: number): Item[] =>
  items.length >= max ? items : [...items, item];

export const removedAt = <Item>(items: Item[], index: number): Item[] =>
  items.filter((_item, current): boolean => current !== index);

export const trimSteps = (steps: string[]): string[] =>
  steps.map((step): string => step.trim()).filter((step): boolean => step.length > 0);

export const isNameValid = (name: string, maxLength: number): boolean => {
  const trimmed = name.trim();
  return trimmed.length > 0 && trimmed.length <= maxLength;
};

// Every row must name a known food (as many quantities as rows) and weigh a
// sensible amount.
export const isIngredientsValid = (
  rows: IngredientRow[],
  quantities: FoodQuantity[],
  maxGrams: number,
): boolean =>
  quantities.length > 0 &&
  quantities.length === rows.length &&
  rows.every((row): boolean => row.grams > 0 && row.grams <= maxGrams);

export const isStepsValid = (trimmedSteps: string[], maxLength: number): boolean =>
  trimmedSteps.length > 0 && trimmedSteps.every((step): boolean => step.length <= maxLength);

export const isPrepMinutesValid = (minutes: number, max: number): boolean =>
  minutes >= 0 && minutes <= max;

export type RecipeFormFields = {
  name: string;
  slot: CustomRecipeDraft['slot'];
  rows: IngredientRow[];
  trimmedSteps: string[];
  prepMinutes: number;
  batch: boolean;
};

export const toDraft = ({
  name,
  slot,
  rows,
  trimmedSteps,
  prepMinutes,
  batch,
}: RecipeFormFields): CustomRecipeDraft => ({
  name: name.trim(),
  slot,
  ingredients: rows
    .filter((row): row is { foodId: string; grams: number } => row.foodId !== undefined)
    .map(({ foodId, grams }): { foodId: string; grams: number } => ({ foodId, grams })),
  steps: trimmedSteps,
  prepMinutes,
  batch,
});
