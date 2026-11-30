import { toggledSlots } from '../rules/lock-slots';
import type { PlannerDayState } from './usePlannerDayState';

export type PlannerLocks = {
  /** Whether this slot is pinned: a spread, an improve pass or a generation
   *  leaves it exactly as it is. */
  isLocked: (day: DayKey, slot: MealSlot) => boolean;
  /** Pins or unpins the dish currently in this slot. Does nothing on an empty
   *  one — there is nothing yet to hold in place. */
  toggleLock: (day: DayKey, slot: MealSlot) => void;
};

export const usePlannerLocks = ({ plan, locked }: PlannerDayState): PlannerLocks => {
  const isLocked = (day: DayKey, slot: MealSlot): boolean => locked.value[day]?.[slot] === true;

  // Nothing to pin until a dish sits in the slot — locking an empty one would
  // freeze nothing and only add a control with no effect to press.
  const toggleLock = (day: DayKey, slot: MealSlot): void => {
    if (plan.value.days[day]?.[slot] === undefined) return;

    locked.value = {
      ...locked.value,
      [day]: toggledSlots(locked.value[day] ?? {}, slot, isLocked(day, slot)),
    };
  };

  return { isLocked, toggleLock };
};
