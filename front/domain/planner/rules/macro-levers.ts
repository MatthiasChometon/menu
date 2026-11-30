import { MACRO_EQUATIONS, MACRO_LEVERS } from '../constants';
import { solveLinear } from './linear-system';

// How much of a macro one lever's current grammes bring.
export const contributionOf = (
  grouped: SolvedQuantity[],
  group: MacroGroup,
  macro: Nutrient,
): number =>
  grouped
    .filter((quantity): boolean => quantity.group === group)
    .reduce((total, { food, grams }): number => total + (food[macro] * grams) / 100, 0);

// Each row is a macro, each column a lever: how much of that macro one unit of
// that lever's current grammes brings.
export const macroSystemOf = (grouped: SolvedQuantity[], targets: Macros): MacroSystem => ({
  matrix: MACRO_EQUATIONS.map((macro): number[] =>
    MACRO_LEVERS.map((group): number => contributionOf(grouped, group, macro)),
  ),
  right: MACRO_EQUATIONS.map((macro): number => targets[macro]),
});

// The three macros are solved around whatever the vegetables were set to,
// never against them. Their grammes leave the right-hand side before the
// system is solved, so the answer lands exactly whatever fibre asked for.
export const solveAroundVegetables = (
  system: MacroSystem,
  grouped: SolvedQuantity[],
  vegetableScale: number,
): MacroAttempt => {
  const right = MACRO_EQUATIONS.map(
    (macro, index): number =>
      (system.right[index] ?? 0) - contributionOf(grouped, 'vegetable', macro) * vegetableScale,
  );
  const answer = solveLinear(system.matrix, right);

  return {
    raw: {
      protein: answer?.[0] ?? 1,
      fat: answer?.[1] ?? 1,
      carbs: answer?.[2] ?? 1,
      vegetable: vegetableScale,
    },
    solved: answer !== undefined,
  };
};
