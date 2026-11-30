import { AISLE_ORDER } from '../constants/catalog';
import {
  buildFoodCatalog,
  buildRecipeCatalog,
  buildSeasoningCatalog,
  freshSeasonings,
} from '../rules/catalog';
import type { CatalogBuilder } from '../types/catalog-builder.type';

// Pure, no Nuxt dependency: the build scripts read the same files the app does.
export const useCatalogBuilder = (): CatalogBuilder => ({
  aisleOrder: AISLE_ORDER,
  buildFoodCatalog,
  buildRecipeCatalog,
  buildSeasoningCatalog,
  freshSeasonings,
});
