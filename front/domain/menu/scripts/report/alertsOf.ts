import { useNutrition } from '../../composables/useNutrition';
import { useTarget } from '../../composables/useTarget';
import type { Menu } from '../../types/week.type';
import { LABELS } from '../labels';

const { macroKeys } = useNutrition();
const { verdict } = useTarget();

export const alertsOf = (menu: Menu): string[] =>
  menu.days.flatMap((day): string[] =>
    macroKeys
      .filter(
        (macro): boolean =>
          verdict(day.macros[macro], menu.targets[macro], macro, menu.tolerancePct) !== 'ok',
      )
      .map((macro): string => {
        const gap = day.macros[macro] - menu.targets[macro];
        return `${day.key} — ${LABELS[macro]}: ${gap >= 0 ? '+' : ''}${Math.round(gap)} vs cible`;
      }),
  );
