import type { ShoppingRevealState } from '../types/shopping-reveal.type';

// The sections (one per aisle, then the seasonings and the pantry) are drawn one per task once the
// list is ready, so no single task carries the whole list; the skeleton holds the place until the
// last one is in, which keeps the swap a single, stable one.
export const useShoppingReveal = (
  isMounted: Readonly<Ref<boolean>>,
  isLoadingEaters: Readonly<Ref<boolean>>,
  aisleCount: () => number,
): ShoppingRevealState => {
  const { stage } = useStagedReveal();
  const isListReady = computed((): boolean => isMounted.value && !isLoadingEaters.value);
  const revealedSections = ref(0);
  const isListShown = ref(false);
  const isSectionShown = (position: number): boolean =>
    isListShown.value || revealedSections.value > position;

  watch(
    isListReady,
    (ready): void => {
      if (!ready) return;
      const sectionCount = aisleCount() + 2;
      for (let section = 0; section < sectionCount; section += 1) {
        stage((): void => {
          revealedSections.value += 1;
          isListShown.value = revealedSections.value >= sectionCount;
        });
      }
    },
    { immediate: true },
  );

  return { isListReady, isListShown, isSectionShown };
};
