import type { MeasurementsInput } from '#gql';
import { createDefaultAnswers } from '../answers.constants';
import { FIRST_PROFILE_STEP, PROFILE_STEPS } from '../constants';

export type ProfileSummaryRow = { label: string; value: string };

// The state of the profile wizard: the answers so far, the step on screen, the
// live preview of the targets and the final save. `save` lets the same wizard
// fill in somebody else's answers: the questions and the live preview are
// identical, only the destination changes.
export const useProfileForm = ({
  initial,
  save,
  onSaved,
}: {
  initial: MeasurementsInput | undefined;
  save: () => ((answers: MeasurementsInput) => Promise<unknown>) | undefined;
  onSaved: () => void;
}): {
  answers: MeasurementsInput;
  stepIndex: Ref<number>;
  stepCount: number;
  currentStep: ComputedRef<string>;
  isLast: ComputedRef<boolean>;
  isSaving: Ref<boolean>;
  hasFailed: Ref<boolean>;
  summaryRows: ComputedRef<ProfileSummaryRow[]>;
  hasPreviewFailed: ComputedRef<boolean>;
  refreshPreview: () => Promise<void>;
  next: () => Promise<void>;
  back: () => void;
} => {
  const { t } = useNuxtApp().$i18n;
  const { save: saveMyProfile } = useProfile();
  const { hasFailed, run } = useAttempt();

  const answers = reactive<MeasurementsInput>(initial ?? createDefaultAnswers());

  const stepIndex = ref(0);
  const stepCount = PROFILE_STEPS.length;
  const isLast = computed((): boolean => stepIndex.value === stepCount - 1);
  const currentStep = computed((): string => PROFILE_STEPS[stepIndex.value] ?? FIRST_PROFILE_STEP);

  // Previewed live from the answers so far, which is what makes the last step
  // feel like a result rather than a form submission.
  const {
    data: preview,
    error: previewError,
    refresh,
  } = useAsyncData(
    'targets-preview',
    async () => (await GqlNutritionTargets({ input: { ...answers } })).nutritionTargets,
    { server: false, immediate: false },
  );

  const refreshPreview = async (): Promise<void> => {
    await refresh();
  };

  const hasPreviewFailed = computed((): boolean => previewError.value !== undefined);

  const isSaving = ref(false);

  const next = async (): Promise<void> => {
    if (isLast.value) return submit();

    stepIndex.value += 1;
    // Read again rather than through isLast: the guard above has already narrowed
    // it to false, though the step has moved since.
    if (stepIndex.value === stepCount - 1) await refreshPreview();
  };

  const back = (): void => {
    if (stepIndex.value > 0) stepIndex.value -= 1;
  };

  // Failure is what was thrown, not what came back: a destination that saves
  // without returning anything is still a destination that saved.
  const submit = async (): Promise<void> => {
    isSaving.value = true;
    try {
      await run(() => (save() ?? saveMyProfile)({ ...answers }));
    } finally {
      isSaving.value = false;
    }

    if (!hasFailed.value) onSaved();
  };

  const summaryRows = computed((): ProfileSummaryRow[] =>
    preview.value === undefined
      ? []
      : [
          { label: t('profile.summary.kcal'), value: `${preview.value.kcal} kcal` },
          { label: t('profile.summary.protein'), value: `${preview.value.protein} g` },
          { label: t('profile.summary.fat'), value: `${preview.value.fat} g` },
          { label: t('profile.summary.carbs'), value: `${preview.value.carbs} g` },
          { label: t('profile.summary.fiber'), value: `${preview.value.fiber} g` },
        ],
  );

  return {
    answers,
    stepIndex,
    stepCount,
    currentStep,
    isLast,
    isSaving,
    hasFailed,
    summaryRows,
    hasPreviewFailed,
    refreshPreview,
    next,
    back,
  };
};
