import { MACRO_LEVERS, MACRO_SCALE, VEGETABLE_SCALE } from '../constants';

export const clampScale = (group: MacroGroup, value: number): number =>
  group === 'vegetable'
    ? Math.min(VEGETABLE_SCALE.max, Math.max(VEGETABLE_SCALE.min, value))
    : Math.min(MACRO_SCALE.max, Math.max(MACRO_SCALE.min, value));

export const roundGrams = (grams: number): number =>
  grams < 5 ? Math.round(grams * 10) / 10 : Math.round(grams);

export const scalesOf = (raw: Record<MacroGroup, number>): Record<MacroGroup, number> => ({
  protein: clampScale('protein', raw.protein),
  fat: clampScale('fat', raw.fat),
  carbs: clampScale('carbs', raw.carbs),
  vegetable: clampScale('vegetable', raw.vegetable),
});

// A lever nobody is using cannot have been clamped: a day with no fat
// source must not be reported impossible on that account. Vegetables are
// left out of this on purpose — running out of them means fibre fell
// short, which the day's verdicts already say, not that the day cannot be
// made.
export const isClamped = (
  grouped: SolvedQuantity[],
  attempt: MacroAttempt,
  scales: Record<MacroGroup, number>,
): boolean => {
  const inUse = (group: MacroGroup): boolean =>
    grouped.some((quantity): boolean => quantity.group === group);

  return (
    !attempt.solved ||
    MACRO_LEVERS.some(
      (group): boolean => inUse(group) && Math.abs(scales[group] - attempt.raw[group]) > 1e-6,
    )
  );
};
