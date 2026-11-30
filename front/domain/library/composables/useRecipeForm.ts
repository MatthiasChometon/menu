import type { CustomRecipe } from '../../customCatalog/types/customCatalog.type';
import type { FoodQuantity } from '../../menu/types/food.type';
import type { Macros } from '../../menu/types/macros.type';
import type { RecipeSlot } from '../../menu/types/recipe.type';
import { RECIPE_FORM_DEFAULTS } from '../constants/recipe-form';
import {
  isIngredientsValid,
  isNameValid,
  isPrepMinutesValid,
  isStepsValid,
  rowsOf,
  stepsOf,
  toDraft,
  trimSteps,
} from '../rules/recipe-form';
import type { RecipeFormState } from '../types/recipe-form.type';

// What the recipe dialog knows besides drawing: the sheet being filled, whether
// it may be saved, and the save itself. Editing is told apart from creating by
// whether a recipe was handed in at all, so one form and one validation serve
// both — a second form would only ever drift from this one.
export const useRecipeForm = (
  recipe: () => CustomRecipe | undefined,
  open: Ref<boolean>,
): RecipeFormState => {
  const { create, update } = useMyRecipes();
  const { foodOf } = useFoods();
  const { macrosOfQuantities } = useNutrition();
  const { t } = useNuxtApp().$i18n;
  const { recipeSlots, toAppSlot, toGraphqlSlot } = useCustomCatalog();
  const { maxNameLength, maxStepLength, maxGramsPerIngredient, maxPrepMinutes } =
    useCustomCatalogConstraints().recipe;

  const isEditing = computed((): boolean => recipe() !== undefined);

  const slotOf = (source: CustomRecipe | undefined): RecipeSlot =>
    source === undefined ? 'main' : toAppSlot(source.slot);

  const name = ref(recipe()?.name ?? '');
  const slot = ref<RecipeSlot>(slotOf(recipe()));
  const rows = ref(rowsOf(recipe()));
  const steps = ref(stepsOf(recipe()));
  const prepMinutes = ref(recipe()?.prepMinutes ?? RECIPE_FORM_DEFAULTS.prepMinutes);
  const batch = ref(recipe()?.batch ?? false);
  const isSaving = ref(false);
  const saveFailed = ref(false);

  // Reset to a blank sheet (or the recipe being edited) each time the dialog
  // opens: closing it on a half-filled form should not leave that draft behind
  // for the next recipe it is asked to create.
  watch(open, (isOpen): void => {
    if (!isOpen) return;
    const source = recipe();
    name.value = source?.name ?? '';
    slot.value = slotOf(source);
    rows.value = rowsOf(source);
    steps.value = stepsOf(source);
    prepMinutes.value = source?.prepMinutes ?? RECIPE_FORM_DEFAULTS.prepMinutes;
    batch.value = source?.batch ?? false;
    saveFailed.value = false;
  });

  // Literal keys, so the translation checker sees every one of them.
  const slotLabels = computed((): Record<RecipeSlot, string> => ({
    main: t('library.myRecipes.slot.main'),
    breakfast: t('library.myRecipes.slot.breakfast'),
    postWorkout: t('library.myRecipes.slot.postWorkout'),
    snack: t('library.myRecipes.slot.snack'),
  }));

  const slotItems = computed((): SelectItem<RecipeSlot>[] =>
    recipeSlots.map((value): SelectItem<RecipeSlot> => ({ label: slotLabels.value[value], value })),
  );

  // What the ingredients so far weigh out to — the auto-calculated macros the
  // reader sees while still typing, the same way a chosen dish shows its
  // nutrition in the recipe page itself.
  const quantities = computed((): FoodQuantity[] =>
    rows.value
      .map(({ foodId, grams }): FoodQuantity | undefined => {
        if (foodId === undefined) return undefined;
        const food = foodOf(foodId);
        return food === undefined ? undefined : { food, grams };
      })
      .filter((quantity): quantity is FoodQuantity => quantity !== undefined),
  );

  const macros = computed((): Macros => macrosOfQuantities(quantities.value));

  const trimmedSteps = computed((): string[] => trimSteps(steps.value));

  const isValid = computed(
    (): boolean =>
      isNameValid(name.value, maxNameLength) &&
      isIngredientsValid(rows.value, quantities.value, maxGramsPerIngredient) &&
      isStepsValid(trimmedSteps.value, maxStepLength) &&
      isPrepMinutesValid(prepMinutes.value, maxPrepMinutes),
  );

  const save = async (): Promise<void> => {
    const input = toDraft({
      name: name.value,
      slot: toGraphqlSlot(slot.value),
      rows: rows.value,
      trimmedSteps: trimmedSteps.value,
      prepMinutes: prepMinutes.value,
      batch: batch.value,
    });
    const source = recipe();
    if (source === undefined) await create(input);
    else await update(source.id, input);
  };

  const submit = async (): Promise<void> => {
    if (!isValid.value) return;

    isSaving.value = true;
    saveFailed.value = false;
    try {
      await save();
      open.value = false;
    } catch {
      saveFailed.value = true;
    } finally {
      isSaving.value = false;
    }
  };

  return {
    isEditing,
    name,
    slot,
    rows,
    steps,
    prepMinutes,
    batch,
    isSaving,
    saveFailed,
    slotItems,
    quantities,
    macros,
    isValid,
    submit,
  };
};
