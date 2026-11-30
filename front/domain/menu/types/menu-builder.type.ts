import type { Day, DayKey, MealSlot } from './meal.type';
import type { Menu, MenuCatalog, RawMenu, ShoppingLine } from './week.type';

export type DaysSummary = Pick<Menu, 'recipes' | 'shoppingList' | 'freshSeasonings' | 'totalPrice'>;

export type MenuBuilder = {
  dayOrder: readonly DayKey[];
  mealOrder: readonly MealSlot[];
  buildShoppingList: (days: Day[]) => ShoppingLine[];
  summarizeDays: (days: Day[], catalog: Pick<MenuCatalog, 'recipeOf' | 'freshOf'>) => DaysSummary;
  buildMenu: (raw: RawMenu, catalog: MenuCatalog) => Menu;
};
