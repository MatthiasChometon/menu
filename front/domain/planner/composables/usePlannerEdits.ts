import { onlyLockedSlots, withoutSlot } from '../rules/lock-slots';
import type { PlannerDayState } from './usePlannerDayState';
import type { PlannerLocks } from './usePlannerLocks';

export type PlannerEdits = {
  chosen: (day: DayKey, slot: MealSlot) => string | undefined;
  choose: (day: DayKey, slot: MealSlot, recipeId: string | undefined) => void;
  copyDay: (from: DayKey, to: DayKey) => void;
  clearDay: (day: DayKey) => void;
};

// The hand edits that change the plan.
export const usePlannerEdits = (
  { plan, locked, touch }: PlannerDayState,
  { isLocked }: PlannerLocks,
): PlannerEdits => {
  // Mutated in place rather than replaced wholesale. Replacing the plan object
  // invalidates every day at once, so picking one dish re-solved all seven and
  // re-rendered thirty-five pickers; touching only the day that changed keeps
  // the screen responsive.
  const choose = (day: DayKey, slot: MealSlot, recipeId: string | undefined): void => {
    // A locked slot only moves once it is unlocked — the whole point of
    // pinning it is that no further edit, manual or automatic, touches it.
    if (isLocked(day, slot)) return;

    const daySlots = (plan.value.days[day] ??= {});
    // A filtered rebuild rather than `delete`: clearing a slot must drop the
    // key without deleting a computed property.
    const kept = withoutSlot(daySlots, slot);

    if (recipeId !== undefined) kept[slot] = recipeId;
    plan.value.days[day] = kept;
    touch();
  };

  // Most days repeat with one dish swapped; retyping five choices to change
  // one is what makes a planner tiring.
  const copyDay = (from: DayKey, to: DayKey): void => {
    plan.value.days[to] = { ...(plan.value.days[from] ?? {}) };
    touch();
  };

  // Locked slots survive the clear: the reader pinned them precisely so a
  // sweep like this one would leave them alone.
  const clearDay = (day: DayKey): void => {
    plan.value.days[day] = onlyLockedSlots(plan.value.days[day] ?? {}, locked.value[day] ?? {});
    touch();
  };

  return {
    chosen: (day: DayKey, slot: MealSlot): string | undefined => plan.value.days[day]?.[slot],
    choose,
    copyDay,
    clearDay,
  };
};
