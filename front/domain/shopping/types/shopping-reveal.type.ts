import type { ComputedRef, Ref } from 'vue';

// The sections of the list, drawn one per task once the list is ready.
export type ShoppingRevealState = {
  isListReady: ComputedRef<boolean>;
  isListShown: Ref<boolean>;
  isSectionShown: (position: number) => boolean;
};
