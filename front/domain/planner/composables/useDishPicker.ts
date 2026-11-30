// What one dish picker works out: which cards to show, which are marked, which
// are out of reach, and the preview that is open. The component only draws.
export const useDishPicker = (planner: Planner, group: () => RecipeSlot): DishPicker => {
  const {
    dishesFor,
    isChosen,
    chosenDishes,
    kindOf,
    isQuick,
    limitsOf,
    isGroupComplete,
    isGroupFull,
    recommendedInSlices,
    fillsIn,
  } = planner;
  const { t } = useNuxtApp().$i18n;
  const { macroLongLabel } = useMenuLabels();
  const { reportError } = useErrorReporting();

  const filter = ref<DishFilter>('all');

  watch(group, (): void => {
    filter.value = 'all';
  });

  const hasFilters = computed((): boolean => group() === 'main');

  const matches = (recipe: Recipe): boolean => {
    if (filter.value === 'all') return true;
    if (filter.value === 'quick') return isQuick(recipe);
    return kindOf(recipe) === filter.value;
  };

  // The order never changes with the selection. Cards that reshuffle the instant
  // one is tapped move the next one out from under the finger — two dishes picked
  // in a row and the first comes undone. What was chosen is shown in its own row
  // above instead, which is the thing that actually needed to be visible.
  const dishes = computed((): Recipe[] =>
    dishesFor(group()).filter((recipe): boolean => isChosen(group(), recipe.id) || matches(recipe)),
  );

  const chosenRecipes = computed((): Recipe[] =>
    dishesFor(group()).filter((recipe): boolean => isChosen(group(), recipe.id)),
  );

  const count = computed((): number => (chosenDishes.value[group()] ?? []).length);

  // Marked, not reordered. Sorting the grid by merit would move a card out from
  // under the finger on every pick; a mark leaves the choice exactly where it was
  // and still puts the balanced options first in the eye.
  //
  // Worked out after the tap has been painted, not during it: ranking a dish means
  // simulating the whole week with it added, for every candidate in the group, and
  // done in the same render as the tick it held the tick back by more than the
  // 100 ms a tap is allowed to take.
  const recommended = ref<Set<string>>(new Set());
  let pendingRanking: ReturnType<typeof setTimeout> | undefined;
  // Each request takes a number; a slice that finds a newer one has been asked for
  // stops, so a quick second tap never waits for the first ranking to finish.
  let latestRequest = 0;

  const rankAfterPaint = (): void => {
    clearTimeout(pendingRanking);
    latestRequest += 1;
    const request = latestRequest;
    requestAnimationFrame((): void => {
      pendingRanking = setTimeout((): void => {
        recommendedInSlices(group(), (): boolean => request !== latestRequest).then(
          (ranked): void => {
            if (ranked !== undefined && request === latestRequest) recommended.value = ranked;
          },
          (error: unknown): void => reportError('planner:ranking', error),
        );
      }, 0);
    });
  };

  onMounted(rankAfterPaint);
  watch([group, chosenDishes], rankAfterPaint);
  onBeforeUnmount((): void => {
    clearTimeout(pendingRanking);
    latestRequest += 1;
  });

  // Says what the dish brings when it closes a real gap, and falls back on the
  // plain mark when nothing in particular is short.
  const markOf = (recipeId: string): string => {
    const macro = fillsIn(group(), recipeId);

    return macro === undefined
      ? t('planner.balance.mark')
      : `${t('planner.balance.richIn')} ${macroLongLabel(macro).toLowerCase()}`;
  };

  const preview = ref<Recipe | undefined>(undefined);
  const isPreviewOpen = computed({
    get: (): boolean => preview.value !== undefined,
    set: (value: boolean): void => {
      if (!value) preview.value = undefined;
    },
  });

  const limits = computed((): { min: number; max: number } => limitsOf(group()));
  const isComplete = computed((): boolean => isGroupComplete(group()));
  const isFull = computed((): boolean => isGroupFull(group()));

  // A card that cannot be added should say so before it is tapped.
  const isLocked = (recipeId: string): boolean => isFull.value && !isChosen(group(), recipeId);

  return {
    filter,
    hasFilters,
    dishes,
    chosenRecipes,
    count,
    recommended,
    markOf,
    preview,
    isPreviewOpen,
    limits,
    isComplete,
    isFull,
    isLocked,
  };
};
