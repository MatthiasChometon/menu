import { SLOT_START_MINUTES } from '../constants';

export type FeaturedSlot = { index: number; isCurrent: boolean };

// The last slot whose window has already opened: with the day's meals kept in
// their natural order, that slot is the one running right now.
export const lastStartedIndex = (meals: Meal[], minutes: number): number | undefined => {
  let result: number | undefined;
  meals.forEach((meal, index): void => {
    if (SLOT_START_MINUTES[meal.slot] <= minutes) result = index;
  });

  return result;
};

// The slot to put in the spotlight, and whether it is actually under way —
// kept pure so the time arithmetic can be tested directly, the way
// usePlannerWeek tests startOf/weeksFrom.
export const featuredSlotOf = (meals: Meal[], now: Date): FeaturedSlot | undefined => {
  if (meals.length === 0) return undefined;

  const minutes = parisMinutesOf(now);
  const started = lastStartedIndex(meals, minutes);

  return started === undefined
    ? { index: 0, isCurrent: false }
    : { index: started, isCurrent: true };
};
