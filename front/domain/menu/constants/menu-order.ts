import type { DayKey, MealSlot } from '../types/menu.type';

export const DAY_ORDER: readonly DayKey[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

export const MEAL_ORDER: readonly MealSlot[] = [
  'breakfast',
  'postWorkout',
  'lunch',
  'snack',
  'dinner',
];
