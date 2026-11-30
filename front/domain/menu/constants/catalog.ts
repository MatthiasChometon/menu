import type { Aisle, RecipeSlot } from '../types/menu.type';

/** The shop aisles in the order a round of the shop visits them. */
export const AISLE_ORDER: readonly Aisle[] = [
  'butcher',
  'dairy',
  'produce',
  'frozen',
  'grocery',
  'supplement',
];

export const RECIPE_SLOTS: readonly RecipeSlot[] = ['main', 'breakfast', 'postWorkout', 'snack'];
