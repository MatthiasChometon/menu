export const withoutSlot = (
  slots: Partial<Record<MealSlot, string>>,
  slot: MealSlot,
): Partial<Record<MealSlot, string>> =>
  Object.fromEntries(Object.entries(slots).filter(([key]): boolean => key !== slot));

export const onlyLockedSlots = (
  slots: Partial<Record<MealSlot, string>>,
  lockedSlots: Partial<Record<MealSlot, true>>,
): Partial<Record<MealSlot, string>> =>
  Object.fromEntries(
    Object.entries(slots).filter(([slot]): boolean => lockedSlots[slot as MealSlot] === true),
  );

export const toggledSlots = (
  current: Partial<Record<MealSlot, true>>,
  slot: MealSlot,
  isLocked: boolean,
): Partial<Record<MealSlot, true>> =>
  isLocked
    ? Object.fromEntries(Object.entries(current).filter(([key]): boolean => key !== slot))
    : { ...current, [slot]: true };
