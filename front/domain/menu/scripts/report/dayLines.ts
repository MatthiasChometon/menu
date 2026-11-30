import { useNutrition } from '../../composables/useNutrition';
import { useTarget } from '../../composables/useTarget';
import type { Macros } from '../../types/macros.type';
import type { Day } from '../../types/meal.type';
import type { Menu } from '../../types/week.type';
import { LABELS, VERDICTS } from '../labels';

const { macroKeys, sumMacros } = useNutrition();
const { verdict } = useTarget();

const pad = (value: number, width: number): string => Math.round(value).toString().padStart(width);

export const totalsLine = (title: string, macros: Macros, menu: Menu): string => {
  const cells = macroKeys.map((macro): string => {
    const unit = macro === 'kcal' ? '' : 'g';
    const state = verdict(macros[macro], menu.targets[macro], macro, menu.tolerancePct);
    return `${LABELS[macro]} ${pad(macros[macro], 5)}${unit} ${(state ? VERDICTS[state] : '').padEnd(4)}`;
  });
  return `${title.padEnd(12)} ${cells.join(' ')}`;
};

export const mealLines = (day: Day): string[] =>
  day.meals.map(
    (meal): string =>
      `  ${meal.slot.padEnd(13)} ${meal.recipe.name.fr.padEnd(24)} ` +
      `${pad(meal.macros.kcal, 4)} kcal | P ${pad(meal.macros.protein, 4)} ` +
      `L ${pad(meal.macros.fat, 4)} G ${pad(meal.macros.carbs, 4)}`,
  );

export const averageOf = (days: Day[]): Macros => {
  const week = sumMacros(days.map((day): Macros => day.macros));
  const count = Math.max(1, days.length);
  return {
    kcal: week.kcal / count,
    protein: week.protein / count,
    fat: week.fat / count,
    carbs: week.carbs / count,
    fiber: week.fiber / count,
  };
};
