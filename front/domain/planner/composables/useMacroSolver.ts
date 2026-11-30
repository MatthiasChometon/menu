// Adjusting a day to its targets is a three-lever problem with a fourth lever
// alongside it. Every food is dominated by one macro — chicken is protein,
// olive oil is fat, rice is carbohydrate — so scaling those groups
// independently lets protein, fat and carbohydrate each land where they
// should, exactly rather than nudged.
//
// Vegetables are the fourth, and they answer for fibre. They carry it at almost
// no energy cost, so asking for more of them is what turns "swap this dish for
// another" into "put more courgette in the one you chose". They move first and
// the three macro levers land around them, rather than all four competing:
// measured on a reference day, the grains and pulses bring 49 g of the fibre
// and the vegetables 4.3 g, so a fibre equation weighed equally with the others
// would trade eighty grammes of carbohydrate for a few grammes of fibre it
// could not reach anyway.
//
// Calories are not a fifth equation: they follow from 4/9/4, which is how
// check_menu.py computes them too.

import { groupOf } from '../rules/macro-group';
import { macroSystemOf } from '../rules/macro-levers';
import { isClamped, roundGrams, scalesOf } from '../rules/macro-scale';
import { settleVegetables } from '../rules/vegetable-fibre';

export const useMacroSolver = (): {
  groupOf: (food: Food) => MacroGroup;
  solve: (quantities: FoodQuantity[], targets: Macros) => SolverOutcome;
} => {
  const { macrosOfQuantities } = useNutrition();

  return {
    groupOf,
    solve: (quantities: FoodQuantity[], targets: Macros): SolverOutcome => {
      const grouped = quantities.map((quantity): SolvedQuantity => ({
        ...quantity,
        group: groupOf(quantity.food),
      }));

      const system = macroSystemOf(grouped, targets);
      const attempt = settleVegetables(system, grouped, targets.fiber);
      const scales = scalesOf(attempt.raw);

      const scaled = grouped.map((quantity): SolvedQuantity => ({
        ...quantity,
        grams: roundGrams(quantity.grams * scales[quantity.group]),
      }));

      return {
        quantities: scaled,
        macros: macrosOfQuantities(scaled),
        scales,
        clamped: isClamped(grouped, attempt, scales),
      };
    },
  };
};
