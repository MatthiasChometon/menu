import type { DropdownMenuItem } from '@nuxt/ui';
import { formatDayMonth } from '../../../infrastructure/performance/dayMonthFormat';
import type { DayCardInput, DayCardState } from '../types/day-card.type';

// What a day card knows besides drawing: the flex actions of its header, the
// leftover slots its meals can offer, and when its body is drawn.
export const useDayCard = (input: DayCardInput): DayCardState => {
  const { day, date, isToday, otherDayKeys, weekDays, defaultOpen } = input;
  const { locale, t } = useNuxtApp().$i18n;
  const { dayLabel } = useMenuLabels();
  const { selectedWeek } = useSelectedWeek();
  const { isDayOff, setDayOff, clearDayOff } = useMealOverrides(selectedWeek);
  const { swapDay } = useMealSwap(selectedWeek);
  const { assignedOriginOf } = useLeftovers(selectedWeek);

  // The slots this day actually has, so "day off" and "swap" only ever touch
  // meals the day is showing — never a slot the plan left empty.
  const slots = computed((): MealSlot[] => day().meals.map((meal): MealSlot => meal.slot));

  // Every day after this one, in week order: what a leftover from today could
  // still reach. A slot already spoken for by another origin is left out — one
  // pot covers one slot at a time.
  const laterDays = computed((): FlexedDay[] => {
    const selfIndex = weekDays().findIndex((entry): boolean => entry.key === day().key);
    return selfIndex === -1 ? [] : weekDays().slice(selfIndex + 1);
  });

  const leftoverTargetsFor = (slot: MealSlot): DayKey[] =>
    laterDays.value
      .filter(
        (candidate): boolean =>
          candidate.meals.some((meal): boolean => meal.slot === slot) &&
          assignedOriginOf(candidate.key, slot) === undefined,
      )
      .map((candidate): DayKey => candidate.key);

  const isOff = computed((): boolean => isDayOff(day().key, slots.value));

  const flexItems = computed((): DropdownMenuItem[][] => [
    [
      isOff.value
        ? {
            label: t('menu.flex.dayOff.undo'),
            icon: 'i-lucide-rotate-ccw',
            onSelect: (): void => clearDayOff(day().key, slots.value),
          }
        : {
            label: t('menu.flex.dayOff.mark'),
            icon: 'i-lucide-coffee',
            onSelect: (): void => setDayOff(day().key, slots.value),
          },
    ],
    otherDayKeys().map((otherKey): DropdownMenuItem => ({
      label: `${t('menu.flex.swap.action')} ${dayLabel(otherKey)}`,
      icon: 'i-lucide-shuffle',
      onSelect: (): void => swapDay(day().key, otherKey, slots.value),
    })),
  ]);

  // "Lundi" alone does not say which Monday. Reading a week meant counting rows
  // to work out where today was, and a shopping list bought on the wrong week is
  // the mistake that costs a trip.
  const dateLabel = computed((): string | undefined => {
    const dayDate = date();
    return dayDate === undefined ? undefined : formatDayMonth(dayDate, locale.value);
  });

  // A day already gone, dimmed so the eye skips it: the week reads as "here is
  // what is left", not "here is a list you must scan for the useful rows".
  //
  // Client-only, like the open card below: "now" on a prerendered page is the day
  // it was built, so before hydration nothing is greyed rather than the wrong
  // thing being greyed.
  const isMounted = useMounted();
  const isPast = computed((): boolean => {
    const dayDate = date();
    if (!isMounted.value || dayDate === undefined || isToday()) return false;

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    return dayDate < startOfToday;
  });

  const isOpen = ref(defaultOpen());

  // A closed day only draws its header. The week is seven of these, each with five
  // meal rows and a macro bar, and drawing all of them up front put the page at
  // about 1.08 s on a throttled phone, over the 1 s a screen is allowed to take
  // once the app is warm. The body is drawn the first time the day is opened.
  const hasBeenOpened = ref(defaultOpen());
  watch(isOpen, (value): void => {
    if (value) hasBeenOpened.value = true;
  });

  // The current day is only known once mounted (a prerendered page would freeze
  // whatever day it was built on), so the open card follows that late signal.
  watch(defaultOpen, (value): void => {
    isOpen.value = value;
  });

  return { leftoverTargetsFor, isOff, flexItems, dateLabel, isPast, isOpen, hasBeenOpened };
};
