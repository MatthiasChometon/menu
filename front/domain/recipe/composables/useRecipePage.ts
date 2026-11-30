import { WEEK_PORTION_ID } from '../constants/recipe-page';
import type { RecipePageState } from '../types/recipe-page.type';

// What the recipe page knows besides drawing: which portion is selected, and
// the quantities, nutrition and seasonings that portion stands for. Call it
// after the recipe's steps have been loaded.
export const useRecipePage = (recipeId: () => string): RecipePageState => {
  const { t } = useNuxtApp().$i18n;
  const { selectedMenu: currentMenu } = useSelectedWeek();
  const { recipeOf } = useRecipes();
  const { variantsOf, portionsOf, weekQuantitiesOf } = useRecipeVariants();
  const { seasoningsOf } = useSeasonings();
  const { macrosOfQuantities } = useNutrition();
  const { isPersonalised, scale } = useMyQuantities();
  const {
    scale: share,
    isLoading: isLoadingEaters,
    hasFailed: hasEatersFailed,
    refresh: refreshEaters,
  } = useHouseholdQuantities();

  const recipe = computed((): Recipe | undefined => recipeOf(recipeId()));

  const variants = computed((): RecipeVariant[] =>
    currentMenu.value === undefined ? [] : variantsOf(currentMenu.value, recipeId()),
  );

  const portions = computed((): number => portionsOf(variants.value));

  const selectedId = ref(WEEK_PORTION_ID);

  const isWeek = computed(
    (): boolean => selectedId.value === WEEK_PORTION_ID && portions.value > 1,
  );

  // The portion the nutrition figures describe: the selected one, or the largest
  // when cooking for the week.
  const variant = computed((): RecipeVariant | undefined => {
    const found = variants.value.find((entry): boolean => entry.id === selectedId.value);
    return found ?? variants.value[0];
  });

  // Cooking for the week covers every serving, not just the ones of the portion
  // the figures below describe.
  const servings = computed((): RecipeServing[] =>
    isWeek.value
      ? variants.value.flatMap((entry): RecipeServing[] => entry.servings)
      : (variant.value?.servings ?? []),
  );

  // Weighed out for whoever is reading, falling back to the recipe as written.
  const portionQuantities = computed((): FoodQuantity[] =>
    variant.value === undefined ? [] : scale(variant.value.quantities, currentMenu.value?.targets),
  );

  // What goes in the pan, and who it is for. The ingredient list shows the total
  // because a dish is cooked once; the portions underneath are for the serving.
  const sharedQuantities = computed((): SharedQuantity[] =>
    variant.value === undefined
      ? []
      : share(
          isWeek.value ? weekQuantitiesOf(variants.value) : variant.value.quantities,
          currentMenu.value?.targets,
        ),
  );

  // The steps weigh what goes in the pan, never a single share: "brown the
  // chicken (180 g)" has to be the chicken that is actually being browned.
  const stepQuantities = computed((): FoodQuantity[] =>
    sharedQuantities.value.map(({ food, total }): FoodQuantity => ({ food, grams: total })),
  );

  // Recomputed rather than read off the menu, so the figures always describe the
  // grammes shown just above — the personalised ones included.
  const portionMacros = computed((): Macros => macrosOfQuantities(portionQuantities.value));

  const seasonings = computed((): Seasoning[] =>
    recipe.value === undefined ? [] : seasoningsOf(recipe.value),
  );

  const portionLabel = (count: number): string =>
    count > 1 ? t('recipe.portions') : t('recipe.portion');

  const portionItems = computed((): SelectItem[] => [
    {
      label: `${t('recipe.wholeWeek')} · ${portions.value} ${portionLabel(portions.value)}`,
      value: WEEK_PORTION_ID,
    },
    ...variants.value.map((entry): SelectItem => ({
      label:
        variants.value.length > 1
          ? entry.isReduced
            ? t('recipe.portionReduced')
            : t('recipe.portionFull')
          : t('recipe.portionSingle'),
      value: entry.id,
    })),
  ]);

  return {
    recipe,
    variant,
    portions,
    selectedId,
    isWeek,
    servings,
    portionQuantities,
    sharedQuantities,
    stepQuantities,
    portionMacros,
    seasonings,
    portionItems,
    portionLabel,
    isPersonalised,
    isLoadingEaters,
    hasEatersFailed,
    refreshEaters,
  };
};
