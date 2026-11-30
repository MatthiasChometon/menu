import type { CustomFood, CustomFoodDraft } from '../../customCatalog/types/customCatalog.type';
import { draftOf, isFoodValid } from '../rules/food-form';
import type { FoodFormState } from '../types/food-form.type';

// What the food dialog knows besides drawing: the sheet being filled, whether
// it may be saved, and the save itself. Editing is told apart from creating by
// whether a food was handed in at all, so one form and one validation serve
// both — a second form would only ever drift from this one.
export const useFoodForm = (
  food: () => CustomFood | undefined,
  open: Ref<boolean>,
): FoodFormState => {
  const { create, update } = useMyFoods();
  const limits = useCustomCatalogConstraints().food;

  const isEditing = computed((): boolean => food() !== undefined);

  const draft = ref<CustomFoodDraft>(draftOf(food()));
  const isSaving = ref(false);
  const saveFailed = ref(false);

  // Reset to a blank sheet (or the food being edited) each time the dialog
  // opens: closing it on a half-filled form should not leave that draft behind
  // for the next food it is asked to create.
  watch(open, (isOpen): void => {
    if (!isOpen) return;
    draft.value = draftOf(food());
    saveFailed.value = false;
  });

  const isValid = computed((): boolean => isFoodValid(draft.value, limits));

  const save = async (): Promise<void> => {
    const input: CustomFoodDraft = { ...draft.value, name: draft.value.name.trim() };
    const source = food();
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

  return { isEditing, draft, isSaving, saveFailed, isValid, submit };
};
