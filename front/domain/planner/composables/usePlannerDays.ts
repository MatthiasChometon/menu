import type { PlannerDayState } from './usePlannerDayState';
import type { PlannerEdits } from './usePlannerEdits';
import type { PlannerLocks } from './usePlannerLocks';
import type { PlannerMeals } from './usePlannerMeals';

export type PlannerDays = PlannerDayState & PlannerMeals & PlannerLocks & PlannerEdits;

// The week as it is laid out on its days: what sits in each slot, what the
// solver makes of each day, and the hand edits that change it.
export const usePlannerDays = (): PlannerDays => {
  const state = usePlannerDayState();
  const locks = usePlannerLocks(state);

  return {
    ...state,
    ...usePlannerMeals(state),
    ...locks,
    ...usePlannerEdits(state, locks),
  };
};
