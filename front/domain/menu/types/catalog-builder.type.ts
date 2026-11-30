import type { Aisle, Food, Recipe, Seasoning } from './menu.type';
import type { RawFood, RawRecipe, RawSeasoning } from './raw-catalog.type';

export type CatalogBuilder = {
  aisleOrder: readonly Aisle[];
  buildFoodCatalog: (raw: Record<string, RawFood>) => Record<string, Food>;
  buildRecipeCatalog: (raw: Record<string, RawRecipe>) => Record<string, Recipe>;
  buildSeasoningCatalog: (raw: Record<string, RawSeasoning>) => Record<string, Seasoning>;
  freshSeasonings: (recipes: Recipe[], catalog: Record<string, Seasoning>) => Seasoning[];
};
