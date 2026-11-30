import type { PlannedDayKey, PlannedMealSlot } from '#gql/default';
import { DAY_TO_API, SLOT_TO_API } from '../week-plan.constants';

export const isDayEntry = (entry: [string, PlannedDayKey]): entry is [DayKey, PlannedDayKey] =>
  Object.hasOwn(DAY_TO_API, entry[0]);

export const isSlotEntry = (
  entry: [string, PlannedMealSlot],
): entry is [MealSlot, PlannedMealSlot] => Object.hasOwn(SLOT_TO_API, entry[0]);
