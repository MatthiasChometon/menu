import type { ComputedRef, Ref } from 'vue';
import type { Eater } from '../../profile/composables/useHouseholdQuantities';

// What the shopping page draws and does, so the page itself only draws.
export type ShoppingPageState = {
  selectedWeek: Ref<string>;
  currentMenu: ComputedRef<Menu | undefined>;
  isLoading: ComputedRef<boolean>;
  hasFailed: ComputedRef<boolean>;
  retry: () => Promise<void>;
  isMounted: Readonly<Ref<boolean>>;
  eaters: ComputedRef<Eater[]>;
  isLoadingEaters: ComputedRef<boolean>;
  isUnscaled: ComputedRef<boolean>;
  activeGroups: ComputedRef<ShoppingGroup[]>;
  activeSeasonings: ComputedRef<Seasoning[]>;
  pantryEntries: ComputedRef<PantryEntry[]>;
  togglePantry: (id: string) => void;
  toggle: (foodId: string) => void;
  totalLines: ComputedRef<number>;
  visiblePickedIds: ComputedRef<string[]>;
  visiblePickedCount: ComputedRef<number>;
  isComplete: ComputedRef<boolean>;
  isListReady: ComputedRef<boolean>;
  isListShown: Ref<boolean>;
  isSectionShown: (position: number) => boolean;
  remainingTotal: ComputedRef<number>;
  estimatedTotal: ComputedRef<number>;
  isSharing: Ref<boolean>;
  shareCurrentList: () => Promise<void>;
  isResetOpen: Ref<boolean>;
  confirmReset: () => void;
};
