import { PLANNER_RULES } from '../constants';

export const verdictsOf = (
  macros: Macros,
  targets: Macros,
  tolerance: MacroTolerance,
): MacroVerdict[] =>
  PLANNER_RULES.macroOrder.map((macro): MacroVerdict => {
    const target = targets[macro];
    const allowed = tolerance[macro] ?? tolerance.default;
    const gapPercent = target === 0 ? 0 : ((macros[macro] - target) / target) * 100;

    return {
      macro,
      actual: macros[macro],
      target,
      gapPercent,
      isWithinTolerance: Math.abs(gapPercent) <= allowed,
    };
  });
