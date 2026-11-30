import { DAY_ORDER, MEAL_ORDER } from '../constants/menu-order';
import { useNutrition } from '../composables/useNutrition';
import type { FoodQuantity } from '../types/food.type';
import type { Macros } from '../types/macros.type';
import type { Day, DayKey, Meal, MealSlot } from '../types/meal.type';
import type { Recipe } from '../types/recipe.type';
import type { Menu, MenuCatalog, RawMeal, RawMenu, ShoppingLine } from '../types/week.type';
import type { DaysSummary } from '../types/menu-builder.type';

const { macrosOfQuantities, sumMacros } = useNutrition();

export const toQuantities = (foods: Record<string, number>, catalog: MenuCatalog): FoodQuantity[] =>
  Object.entries(foods)
    .map(([id, grams]): FoodQuantity | undefined => {
      const food = catalog.foodOf(id);
      return food === undefined ? undefined : { food, grams };
    })
    .filter((quantity): quantity is FoodQuantity => quantity !== undefined);

export const buildMeal = (slot: MealSlot, raw: RawMeal, catalog: MenuCatalog): Meal | undefined => {
  const recipe = catalog.recipeOf(raw.recipe);
  if (recipe === undefined) return undefined;

  const quantities = toQuantities(raw.foods, catalog);
  const macros = macrosOfQuantities(quantities);
  const reference = macrosOfQuantities(toQuantities(recipe.ingredients, catalog));

  return {
    slot,
    recipe,
    quantities,
    macros,
    portionRatio: reference.kcal === 0 ? 1 : macros.kcal / reference.kcal,
  };
};

export const buildDay = (
  key: DayKey,
  rawMeals: Record<string, RawMeal>,
  catalog: MenuCatalog,
): Day => {
  const meals = MEAL_ORDER.map((slot): Meal | undefined => {
    const raw = rawMeals[slot];
    return raw === undefined ? undefined : buildMeal(slot, raw, catalog);
  }).filter((meal): meal is Meal => meal !== undefined);

  return { key, meals, macros: sumMacros(meals.map((meal): Macros => meal.macros)) };
};

// Every food a set of days needs, once, priced. Shared with the composed
// week (which has no published shopping list to read) and with the flexed
// week (which zeroes out whatever a reused pot no longer needs bought).
export const buildShoppingList = (days: Day[]): ShoppingLine[] => {
  const gramsByFood = new Map<string, FoodQuantity>();
  for (const day of days) {
    for (const meal of day.meals) {
      for (const { food, grams } of meal.quantities) {
        const existing = gramsByFood.get(food.id);
        gramsByFood.set(food.id, { food, grams: (existing?.grams ?? 0) + grams });
      }
    }
  }

  return [...gramsByFood.values()]
    .map(({ food, grams }): ShoppingLine => {
      const rounded = Math.round(grams);
      return { food, grams: rounded, price: (food.pricePerKg * rounded) / 1000 };
    })
    .sort((left, right): number => right.price - left.price);
};

// What follows from a set of days, whoever composed them: the recipes they
// use, the shopping list, the fresh seasonings and the price. The one place a
// published week and a composed week agree on what a week costs.
export const summarizeDays = (
  days: Day[],
  catalog: Pick<MenuCatalog, 'recipeOf' | 'freshOf'>,
): DaysSummary => {
  const shoppingList = buildShoppingList(days);
  const usedRecipeIds = new Set(
    days.flatMap((day): string[] => day.meals.map((meal): string => meal.recipe.id)),
  );
  const recipes = [...usedRecipeIds]
    .map((id): Recipe | undefined => catalog.recipeOf(id))
    .filter((recipe): recipe is Recipe => recipe !== undefined);

  return {
    recipes,
    shoppingList,
    freshSeasonings: catalog.freshOf(recipes),
    totalPrice: shoppingList.reduce((total, line): number => total + line.price, 0),
  };
};

export const buildMenu = (raw: RawMenu, catalog: MenuCatalog): Menu => {
  const days = DAY_ORDER.map((key): Day | undefined => {
    const rawDay = raw.days[key];
    return rawDay === undefined ? undefined : buildDay(key, rawDay, catalog);
  }).filter((day): day is Day => day !== undefined);

  const { tolerancePct, ...targets } = raw.targets;

  return {
    weekOf: raw.weekOf,
    deliveryAt: raw.deliveryAt,
    targets,
    tolerancePct: tolerancePct ?? { default: 5 },
    days,
    ...summarizeDays(days, catalog),
  };
};
