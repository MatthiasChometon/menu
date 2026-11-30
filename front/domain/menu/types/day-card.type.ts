import type { DropdownMenuItem } from '@nuxt/ui';
import type { ComputedRef, Ref } from 'vue';

/** What a day card gives `useDayCard`, as getters so the props stay reactive. */
export type DayCardInput = {
  day: () => FlexedDay;
  date: () => Date | undefined;
  isToday: () => boolean;
  otherDayKeys: () => DayKey[];
  weekDays: () => FlexedDay[];
  defaultOpen: () => boolean;
};

/** What a day card reads off `useDayCard`. */
export type DayCardState = {
  leftoverTargetsFor: (slot: MealSlot) => DayKey[];
  isOff: ComputedRef<boolean>;
  flexItems: ComputedRef<DropdownMenuItem[][]>;
  dateLabel: ComputedRef<string | undefined>;
  isPast: ComputedRef<boolean>;
  isOpen: Ref<boolean>;
  hasBeenOpened: Ref<boolean>;
};
