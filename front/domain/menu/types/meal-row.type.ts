import type { DropdownMenuItem } from '@nuxt/ui';
import type { ComputedRef } from 'vue';

/** What a meal row reads off `useMealRow`. */
export type MealRowState = {
  isReduced: ComputedRef<boolean>;
  eaten: ComputedRef<boolean>;
  isReady: ComputedRef<boolean>;
  isExcluded: ComputedRef<boolean>;
  menuItems: ComputedRef<DropdownMenuItem[][]>;
  toggleEaten: (day: DayKey, slot: MealSlot) => void;
  useLeftoverHere: (day: DayKey, slot: MealSlot) => void;
  declineLeftover: (day: DayKey, slot: MealSlot) => void;
};
