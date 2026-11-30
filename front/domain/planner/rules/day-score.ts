import { DAY_ERROR, MACRO_WEIGHT } from '../constants';

// Gaps already inside tolerance are discounted rather than ignored, so a swap
// still prefers the middle of the range to its edge.
export const errorOf = (day: PlannedDay): number =>
  day.verdicts.reduce(
    (total, verdict): number =>
      total +
      (Math.abs(verdict.gapPercent) * (MACRO_WEIGHT[verdict.macro] ?? 1)) /
        (verdict.isWithinTolerance ? DAY_ERROR.withinToleranceDivisor : 1),
    day.isImpossible ? DAY_ERROR.impossiblePenalty : 0,
  );

export const gapOf = (day: PlannedDay, macro: keyof Macros): number =>
  day.verdicts.find((verdict): boolean => verdict.macro === macro)?.gapPercent ?? 0;
