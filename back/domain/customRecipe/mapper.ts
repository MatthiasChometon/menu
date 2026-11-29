import type { customRecipe, StoredIngredients } from './schema';
import type { CustomRecipeIngredient, CustomRecipeRecord } from './type';

export const toStoredIngredients = (ingredients: CustomRecipeIngredient[]): StoredIngredients =>
  Object.fromEntries(ingredients.map(({ foodId, grams }): [string, number] => [foodId, grams]));

const toIngredientList = (stored: StoredIngredients): CustomRecipeIngredient[] =>
  Object.entries(stored).map(([foodId, grams]): CustomRecipeIngredient => ({ foodId, grams }));

export const toRecipe = (record: typeof customRecipe.$inferSelect): CustomRecipeRecord => ({
  id: record.id,
  name: record.name,
  slot: record.slot,
  ingredients: toIngredientList(record.ingredients),
  steps: record.steps,
  prepMinutes: record.prepMinutes,
  batch: record.batch,
});
