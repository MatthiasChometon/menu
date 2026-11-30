import type { PlannedDayKey, PlannedMealSlot } from '#gql/default';
import type { WeekPlanInput } from '#gql';
import { isDayEntry, isSlotEntry } from './guards/week-plan.guards';
import { DAY_TO_API, SLOT_TO_API } from './week-plan.constants';

const DAY_FROM_API = new Map<string, DayKey>(
  Object.entries(DAY_TO_API)
    .filter(isDayEntry)
    .map(([key, value]): [string, DayKey] => [value, key]),
);

const SLOT_FROM_API = new Map<string, MealSlot>(
  Object.entries(SLOT_TO_API)
    .filter(isSlotEntry)
    .map(([key, value]): [string, MealSlot] => [value, key]),
);

const API_DAYS = new Map<string, PlannedDayKey>(Object.entries(DAY_TO_API));
const API_SLOTS = new Map<string, PlannedMealSlot>(Object.entries(SLOT_TO_API));

const apiDayOf = (day: string): PlannedDayKey => {
  const found = API_DAYS.get(day);
  if (found === undefined) throw new Error(`Unknown day in a plan to save: ${day}`);

  return found;
};

const apiSlotOf = (slot: string): PlannedMealSlot => {
  const found = API_SLOTS.get(slot);
  if (found === undefined) throw new Error(`Unknown meal slot in a plan to save: ${slot}`);

  return found;
};

// An unknown value is refused rather than coerced to Monday or lunch: a plan the
// site cannot read must surface as a failed load (and its retry), not as a week
// quietly rearranged.
const dayFromApi = (value: string): DayKey => {
  const day = DAY_FROM_API.get(value);
  if (day === undefined) throw new Error(`Unknown day in a stored plan: ${value}`);

  return day;
};

const slotFromApi = (value: string): MealSlot => {
  const slot = SLOT_FROM_API.get(value);
  if (slot === undefined) throw new Error(`Unknown meal slot in a stored plan: ${value}`);

  return slot;
};

// Empty days are dropped: a day nobody composed is an absent day, not a day
// planned as empty, and sending it back would grow the row for nothing.
export const toInput = (plan: PlannedWeek): WeekPlanInput => ({
  weekOf: plan.weekOf,
  days: Object.entries(plan.days)
    .map(([day, slots]) => ({
      day: apiDayOf(day),
      meals: Object.entries(slots).map(([slot, recipeId]) => ({
        slot: apiSlotOf(slot),
        recipeId: String(recipeId),
      })),
    }))
    .filter((day): boolean => day.meals.length > 0),
});

export const fromApi = (weekOf: string, days: ApiPlannedDay[]): PlannedWeek => ({
  weekOf,
  days: Object.fromEntries(
    days.map((entry): [DayKey, Partial<Record<MealSlot, string>>] => [
      dayFromApi(entry.day),
      Object.fromEntries(
        entry.meals.map((meal): [MealSlot, string] => [slotFromApi(meal.slot), meal.recipeId]),
      ),
    ]),
  ),
});
