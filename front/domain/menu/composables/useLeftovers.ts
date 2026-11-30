import { assignmentsFor, decisionsFor, originsFor } from '../stores/leftovers.stores';
import { mealKey } from '../rules/meal-key';
import { samePointer } from '../rules/same-pointer';

// A pot in the fridge outlives the meal it was cooked for: marking one here
// says tomorrow's version of that slot can be it again, instead of a fresh
// cook or a shop trip. Choosing a slot on purpose — however far out — is the
// same idea made explicit, so it lives here too.
export const useLeftovers = (
  week: MaybeRefOrGetter<string>,
): {
  hasLeftover: (day: DayKey, slot: MealSlot) => boolean;
  markLeftover: (day: DayKey, slot: MealSlot) => void;
  clearLeftover: (day: DayKey, slot: MealSlot) => void;
  decisionAt: (day: DayKey, slot: MealSlot) => LeftoverDecision | undefined;
  useLeftoverHere: (day: DayKey, slot: MealSlot) => void;
  declineLeftover: (day: DayKey, slot: MealSlot) => void;
  clearDecision: (day: DayKey, slot: MealSlot) => void;
  /** The dish standing in at this slot, when it was chosen on purpose rather
   *  than nudged from the day before. */
  assignedOriginOf: (day: DayKey, slot: MealSlot) => MealPointer | undefined;
  /** Where this dish's leftovers were sent, if they were. */
  assignedTargetOf: (day: DayKey, slot: MealSlot) => MealPointer | undefined;
  /** Sends the origin's leftovers to the target slot, replacing whatever that
   *  origin was already sending elsewhere and whatever the target was already
   *  showing. */
  assignLeftover: (
    originDay: DayKey,
    originSlot: MealSlot,
    targetDay: DayKey,
    targetSlot: MealSlot,
  ) => void;
  /** Drops the assignment this slot is part of, on either side of it. */
  clearAssignment: (day: DayKey, slot: MealSlot) => void;
  reset: () => void;
} => {
  const origins = computed((): string[] => originsFor(toValue(week)).value);
  const decisions = computed(
    (): Record<string, LeftoverDecision> => decisionsFor(toValue(week)).value,
  );
  const assignments = computed((): LeftoverAssignment[] => assignmentsFor(toValue(week)).value);

  const setDecision = (day: DayKey, slot: MealSlot, decision: LeftoverDecision): void => {
    const store = decisionsFor(toValue(week));
    store.value = { ...store.value, [mealKey(day, slot)]: decision };
  };

  return {
    hasLeftover: (day: DayKey, slot: MealSlot): boolean =>
      origins.value.includes(mealKey(day, slot)),
    markLeftover: (day: DayKey, slot: MealSlot): void => {
      const store = originsFor(toValue(week));
      const key = mealKey(day, slot);
      if (!store.value.includes(key)) store.value = [...store.value, key];
    },
    clearLeftover: (day: DayKey, slot: MealSlot): void => {
      const store = originsFor(toValue(week));
      const key = mealKey(day, slot);
      store.value = store.value.filter((entry): boolean => entry !== key);
    },
    decisionAt: (day: DayKey, slot: MealSlot): LeftoverDecision | undefined =>
      decisions.value[mealKey(day, slot)],
    useLeftoverHere: (day: DayKey, slot: MealSlot): void => setDecision(day, slot, 'used'),
    declineLeftover: (day: DayKey, slot: MealSlot): void => setDecision(day, slot, 'declined'),
    clearDecision: (day: DayKey, slot: MealSlot): void => {
      const store = decisionsFor(toValue(week));
      const key = mealKey(day, slot);
      store.value = Object.fromEntries(
        Object.entries(store.value).filter(([entry]): boolean => entry !== key),
      );
    },
    assignedOriginOf: (day: DayKey, slot: MealSlot): MealPointer | undefined =>
      assignments.value.find((entry): boolean => samePointer(entry.target, { day, slot }))?.origin,
    assignedTargetOf: (day: DayKey, slot: MealSlot): MealPointer | undefined =>
      assignments.value.find((entry): boolean => samePointer(entry.origin, { day, slot }))?.target,
    assignLeftover: (
      originDay: DayKey,
      originSlot: MealSlot,
      targetDay: DayKey,
      targetSlot: MealSlot,
    ): void => {
      const origin = { day: originDay, slot: originSlot };
      const target = { day: targetDay, slot: targetSlot };
      const store = assignmentsFor(toValue(week));
      const withoutClashing = store.value.filter(
        (entry): boolean =>
          !samePointer(entry.origin, origin) && !samePointer(entry.target, target),
      );
      store.value = [...withoutClashing, { origin, target }];
    },
    clearAssignment: (day: DayKey, slot: MealSlot): void => {
      const store = assignmentsFor(toValue(week));
      const pointer = { day, slot };
      store.value = store.value.filter(
        (entry): boolean =>
          !samePointer(entry.origin, pointer) && !samePointer(entry.target, pointer),
      );
    },
    reset: (): void => {
      originsFor(toValue(week)).value = [];
      decisionsFor(toValue(week)).value = {};
      assignmentsFor(toValue(week)).value = [];
    },
  };
};
