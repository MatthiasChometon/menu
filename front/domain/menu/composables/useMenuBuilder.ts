import { DAY_ORDER, MEAL_ORDER } from '../constants/menu-order';
import { buildMenu, buildShoppingList, summarizeDays } from '../rules/menu-builder';
import type { MenuBuilder } from '../types/menu-builder.type';

// Pure, no Nuxt dependency: the check script builds a week exactly as the app does.
export const useMenuBuilder = (): MenuBuilder => ({
  dayOrder: DAY_ORDER,
  mealOrder: MEAL_ORDER,
  buildShoppingList,
  summarizeDays,
  buildMenu,
});
