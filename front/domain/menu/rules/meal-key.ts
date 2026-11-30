import type { DayKey, MealSlot } from '../types/meal.type';

// The key one slot of the week is stored under, in every per-week store
// (overrides, swaps, leftovers).
export const mealKey = (day: DayKey, slot: MealSlot): string => `${day}:${slot}`;
