import { WINDOW } from '../constants';
import { daysFrom, weeksFrom, weekToCompose } from '../rules/window';

// The window being composed, and how many days it spans. Deliberately its own
// state, not the one the rest of the app is reading: browsing last week's
// shopping list should not decide which window the next one is written into —
// and a window can be composed long before it has a menu to browse at all.
export const usePlannerWeek = (): {
  week: Ref<string>;
  weeks: ComputedRef<string[]>;
  /** How many days the window spans, 3 to 7. */
  length: Ref<number>;
  /** The weekday keys of the window, in order from its first day. */
  days: ComputedRef<DayKey[]>;
  /** False until the browser's date is known: no window can start "today" from a
   *  page built weeks earlier. */
  isReady: ComputedRef<boolean>;
  go: (step: number) => void;
  canGo: (step: number) => boolean;
  labelOf: (weekOf: string) => string;
  dateOf: (weekOf: string) => string;
} => {
  const { menus } = useMenu();
  const { t, locale } = useNuxtApp().$i18n;

  const week = useState<string>('planner:week', (): string => '');
  const now = useState<Date | undefined>('planner:now', (): undefined => undefined);
  const length = useState<number>('planner:length', (): number => WINDOW.defaultLength);

  // Today is knowable only in the browser, and only after the markup built weeks
  // ago has been hydrated — reading it any earlier makes the server and the
  // client disagree about which day it is.
  const start = (): void => {
    if (now.value !== undefined) return;

    const today = new Date();
    now.value = today;

    if (week.value === '')
      week.value = weekToCompose(
        today,
        menus.map((menu): string => menu.weekOf),
      );
  };

  // Guarded: this composable is also reached from usePlanner, which components
  // call outside setup. An unguarded onMounted there attaches to nothing, warns,
  // and leaves the window unnamed for good.
  if (getCurrentInstance() !== null) onMounted(start);

  const weeks = computed((): string[] => (now.value === undefined ? [] : weeksFrom(now.value)));

  const index = computed((): number => weeks.value.indexOf(week.value));

  const canGo = (step: number): boolean => weeks.value[index.value + step] !== undefined;

  const dateOf = (weekOf: string): string =>
    new Date(utcMidnightOf(weekOf)).toLocaleDateString(locale.value, {
      day: 'numeric',
      month: 'long',
      timeZone: 'UTC',
    });

  return {
    week,
    weeks,
    length,
    days: computed((): DayKey[] => daysFrom(week.value, length.value)),
    isReady: computed((): boolean => now.value !== undefined && week.value !== ''),
    canGo,
    go: (step: number): void => {
      const next = weeks.value[index.value + step];
      if (next !== undefined) week.value = next;
    },
    dateOf,
    // "Cette semaine" and "La semaine prochaine" are how anybody names the days
    // right ahead; past two windows out only the date means anything.
    labelOf: (weekOf: string): string => {
      const offset = weeks.value.indexOf(weekOf);
      if (offset === 0) return t('menu.week.current');
      if (offset === 1) return t('menu.week.next');

      return `${t('menu.weekOf')} ${dateOf(weekOf)}`;
    },
  };
};
