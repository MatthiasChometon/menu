import { useNutrition } from '../../composables/useNutrition';
import { useTarget } from '../../composables/useTarget';
import type { Menu } from '../../types/week.type';
import { LABELS, RULE } from '../labels';
import { averageOf, mealLines, totalsLine } from './dayLines';

const { macroKeys } = useNutrition();
const { toleranceFor } = useTarget();

export const printReport = (menu: Menu, detail: boolean): void => {
  const targetList = macroKeys
    .map(
      (macro): string =>
        `${LABELS[macro]} ${menu.targets[macro]} (+/-${Math.round(toleranceFor(macro, menu.tolerancePct))}%)`,
    )
    .join(', ');

  console.log(RULE);
  console.log(`MENU ${menu.weekOf} — ${menu.days.length} jours — cibles: ${targetList}`);
  console.log(RULE);

  for (const day of menu.days) {
    console.log(`\n--- ${day.key.toUpperCase()} ---`);
    if (detail) for (const line of mealLines(day)) console.log(line);
    console.log(totalsLine('TOTAL', day.macros, menu));
  }

  console.log('\n' + RULE);
  console.log(totalsLine('MOYENNE/J', averageOf(menu.days), menu));
  console.log(
    `Cout estime: ${Math.round(menu.totalPrice)} EUR pour ${menu.days.length} jours ` +
      `(${(menu.totalPrice / Math.max(1, menu.days.length)).toFixed(1)} EUR/jour)`,
  );
};
