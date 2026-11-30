import { activeIdsOf, isBasketComplete, pickedCountOf, priceTotalOf } from '../rules/basket';
import type { ShoppingPageState } from '../types/shopping-page.type';

// What the shopping page knows besides drawing: the basket for the week
// (grouped, scaled for the household, minus what is in the pantry), how far it
// is ticked off, what it costs, and the share and reset actions.
export const useShoppingPage = (): ShoppingPageState => {
  const {
    selectedWeek,
    selectedMenu: currentMenu,
    isLoading,
    hasFailed,
    retry,
  } = useSelectedWeek();
  const { groupsOf } = useShoppingGroups();
  const { eaters, isLoading: isLoadingEaters, isUnscaled, linesFor } = useShoppingQuantities();
  const isMounted = useMountedStaged();

  const { pickedIds, toggle, clear } = useShoppingCart(selectedWeek);

  // A slot standing in for a reused pot buys nothing new: the list has to read
  // what actually needs shopping for, not the plan as first written.
  const { shoppingMenu } = useFlexedWeek(currentMenu);

  // Scaled for everyone who eats it before being grouped: the aisles and the
  // totals both have to speak of the same basket.
  const householdMenu = computed((): Menu | undefined =>
    shoppingMenu.value === undefined
      ? undefined
      : { ...shoppingMenu.value, shoppingList: linesFor(shoppingMenu.value) },
  );

  const groups = computed((): ShoppingGroup[] =>
    householdMenu.value === undefined ? [] : groupsOf(householdMenu.value),
  );

  const freshSeasonings = computed((): Seasoning[] => currentMenu.value?.freshSeasonings ?? []);

  // What is already at home steps out of the active list, the total and the
  // count below — the shelf keeps it, out of the way but one tap from coming back.
  const {
    toggle: togglePantry,
    activeGroups,
    activeSeasonings,
    pantryEntries,
  } = useShoppingPantry(groups, freshSeasonings);

  const activeIds = computed((): string[] =>
    activeIdsOf(activeGroups.value, activeSeasonings.value),
  );
  const totalLines = computed((): number => activeIds.value.length);

  // Ticks only apply once mounted: the prerendered HTML knows nothing about
  // localStorage, and rendering them server-side would break hydration.
  const visiblePickedIds = computed((): string[] => (isMounted.value ? pickedIds.value : []));
  const visiblePickedCount = computed((): number =>
    pickedCountOf(visiblePickedIds.value, activeIds.value),
  );

  const { isListReady, isListShown, isSectionShown } = useShoppingReveal(
    isMounted,
    isLoadingEaters,
    (): number => activeGroups.value.length,
  );

  const isComplete = computed((): boolean =>
    isBasketComplete(totalLines.value, visiblePickedCount.value),
  );

  // What is left to buy, priced: the pantry has already been subtracted from
  // every group above, so summing them back up is the whole story.
  const remainingTotal = computed((): number => priceTotalOf(activeGroups.value));

  // The whole basket the menu expects to cost, before the pantry takes anything
  // out: the honest figure to set a receipt for the week against, since a receipt
  // covers what was actually bought, shelf staples and all.
  const estimatedTotal = computed((): number => priceTotalOf(groups.value));

  const { isSharing, shareList } = useShoppingShare();
  const shareCurrentList = async (): Promise<void> => {
    await shareList({ groups: activeGroups.value, seasonings: activeSeasonings.value });
  };

  const isResetOpen = ref(false);

  const confirmReset = (): void => {
    clear();
    isResetOpen.value = false;
  };

  return {
    selectedWeek,
    currentMenu,
    isLoading,
    hasFailed,
    retry,
    isMounted,
    eaters,
    isLoadingEaters,
    isUnscaled,
    activeGroups,
    activeSeasonings,
    pantryEntries,
    togglePantry,
    toggle,
    totalLines,
    visiblePickedIds,
    visiblePickedCount,
    isComplete,
    isListReady,
    isListShown,
    isSectionShown,
    remainingTotal,
    estimatedTotal,
    isSharing,
    shareCurrentList,
    isResetOpen,
    confirmReset,
  };
};
