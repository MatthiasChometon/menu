import type { Ref } from 'vue';
import { formatDayMonth } from '../../../infrastructure/performance/dayMonthFormat';

// How the week picker names a week. `now` is knowable only in the browser: until
// it is, no week can be called "this week" without risking saying it of the
// wrong one.
export const useWeekPickerLabels = (
  now: Ref<Date | undefined>,
): {
  dateOf: (weekOf: string) => string;
  nameOf: (weekOf: string) => string;
  subtitleOf: (weekOf: string) => string | undefined;
} => {
  const { keyOf } = useWeekLabel();
  const { weekLabel } = useMenuLabels();
  const { locale, t } = useNuxtApp().$i18n;

  const dateOf = (weekOf: string): string =>
    formatDayMonth(new Date(`${weekOf}T00:00:00`), locale.value);

  // A name when the week has one, the date otherwise. Both are shown at once —
  // "Cette semaine" tells you where you are, the date tells you which one.
  const nameOf = (weekOf: string): string => {
    const key = now.value === undefined ? undefined : keyOf(weekOf, now.value);

    return key === undefined ? dateOf(weekOf) : weekLabel(key);
  };

  const subtitleOf = (weekOf: string): string | undefined => {
    const key = now.value === undefined ? undefined : keyOf(weekOf, now.value);

    return key === undefined ? undefined : `${t('menu.weekOf')} ${dateOf(weekOf)}`;
  };

  return { dateOf, nameOf, subtitleOf };
};
