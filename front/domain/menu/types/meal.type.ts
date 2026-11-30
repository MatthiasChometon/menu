import type { FoodQuantity } from './food.type';
import type { Macros } from './macros.type';
import type { Recipe } from './recipe.type';

export type MealSlot = 'breakfast' | 'postWorkout' | 'lunch' | 'snack' | 'dinner';

export type DayKey =
  'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export type Meal = {
  slot: MealSlot;
  recipe: Recipe;
  quantities: FoodQuantity[];
  macros: Macros;
  portionRatio: number;
};

export type Day = {
  key: DayKey;
  meals: Meal[];
  macros: Macros;
};
