import { MACRO_LEVERS } from '../constants';
import { contributionOf, solveAroundVegetables } from './macro-levers';
import { clampScale } from './macro-scale';

// Vegetables move for fibre, and only as far as fibre needs. Deliberately
// not a fourth equation weighed against the others: a day's fibre comes
// overwhelmingly from its grains and pulses — 49 g of a reference day's
// 56, against 4.3 g from the vegetables — so letting it compete bought a
// few grams of fibre by throwing carbohydrate off by eighty. Here they
// close what gap they can and the macros still land exactly.
export const settleVegetables = (
  system: MacroSystem,
  grouped: SolvedQuantity[],
  fibreTarget: number,
): MacroAttempt => {
  const vegetableFibre = contributionOf(grouped, 'vegetable', 'fiber');

  let attempt = solveAroundVegetables(system, grouped, 1);
  if (vegetableFibre <= 0) return attempt;

  // Each pass re-reads how much fibre the macro levers ended up serving,
  // which moves as they settle. Three is enough: the coupling is weak in
  // this direction, so it converges almost at once.
  for (let pass = 0; pass < 3; pass += 1) {
    const fromMacros = MACRO_LEVERS.reduce(
      (total, group): number =>
        total + contributionOf(grouped, group, 'fiber') * clampScale(group, attempt.raw[group]),
      0,
    );
    const vegetableScale = clampScale('vegetable', (fibreTarget - fromMacros) / vegetableFibre);
    attempt = solveAroundVegetables(system, grouped, vegetableScale);
  }

  return attempt;
};
