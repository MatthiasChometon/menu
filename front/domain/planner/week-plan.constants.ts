// The enums live in the generated module itself: '#gql' re-exports the inputs
// and the operations, not the enum values the maps below need.
import { PlannedDayKey, PlannedMealSlot } from '#gql/default';

// The API speaks in SCREAMING_CASE enums; the site speaks in the keys its content
// uses. One table each way rather than a clever transform, so a missing case is a
// type error instead of a silent drop.
export const DAY_TO_API: Record<DayKey, PlannedDayKey> = {
  monday: PlannedDayKey.MONDAY,
  tuesday: PlannedDayKey.TUESDAY,
  wednesday: PlannedDayKey.WEDNESDAY,
  thursday: PlannedDayKey.THURSDAY,
  friday: PlannedDayKey.FRIDAY,
  saturday: PlannedDayKey.SATURDAY,
  sunday: PlannedDayKey.SUNDAY,
};

export const SLOT_TO_API: Record<MealSlot, PlannedMealSlot> = {
  breakfast: PlannedMealSlot.BREAKFAST,
  postWorkout: PlannedMealSlot.POST_WORKOUT,
  lunch: PlannedMealSlot.LUNCH,
  snack: PlannedMealSlot.SNACK,
  dinner: PlannedMealSlot.DINNER,
};
