import type { DayKey, MealSlot } from '../types/menu.type';

// The key one slot of the week is stored under, in every per-week store
// (overrides, swaps, leftovers).
export const mealKey = (day: DayKey, slot: MealSlot): string => `${day}:${slot}`;
