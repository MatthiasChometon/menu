<script setup lang="ts">
import type { MeasurementsInput } from '#gql';

// `save` lets the same wizard fill in somebody else's answers: the questions
// and the live preview are identical, only the destination changes.
const { initial, save: saveAnswers } = defineProps<{
  initial?: MeasurementsInput;
  save?: (answers: MeasurementsInput) => Promise<unknown>;
}>();
const emit = defineEmits<{ saved: [] }>();

const { goals, sexes, activities, trainingTypes, starchQualities, appetites } = useProfileChoices();
const {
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
} = useProfileForm({
  initial,
  save: () => saveAnswers,
  onSaved: (): void => emit('saved'),
});
</script>

<template>
  <div class="mx-auto max-w-lg">
    <div class="mb-6">
      <p class="mb-2 text-sm text-muted">
        {{ $t('profile.onboarding.step') }} {{ stepIndex + 1 }} {{ $t('profile.onboarding.of') }}
        {{ stepCount }}
      </p>
      <UProgress :model-value="((stepIndex + 1) / stepCount) * 100" size="sm" />
    </div>

    <ProfileStepChoice
      v-if="currentStep === 'goal'"
      v-model="answers.goal"
      :choices="goals"
      :legend="$t('profile.goal.question')"
    />

    <ProfileStepChoice
      v-else-if="currentStep === 'sex'"
      v-model="answers.sex"
      :choices="sexes"
      :legend="$t('profile.sex.question')"
      :why="$t('profile.sex.why')"
    />

    <ProfileStepBody
      v-else-if="currentStep === 'body'"
      v-model:age="answers.age"
      v-model:height-cm="answers.heightCm"
      v-model:weight-kg="answers.weightKg"
    />

    <ProfileStepChoice
      v-else-if="currentStep === 'dailyActivity'"
      v-model="answers.dailyActivity"
      :choices="activities"
      :legend="$t('profile.dailyActivity.question')"
    />

    <ProfileStepTraining
      v-else-if="currentStep === 'training'"
      v-model:days="answers.trainingDaysPerWeek"
      v-model:type="answers.trainingType"
      :training-types="trainingTypes"
    />

    <ProfileStepChoice
      v-else-if="currentStep === 'starch'"
      v-model="answers.starchQuality"
      :choices="starchQualities"
      :legend="$t('profile.starchQuality.question')"
      :why="$t('profile.starchQuality.why')"
    />

    <ProfileStepChoice
      v-else-if="currentStep === 'appetite'"
      v-model="answers.appetite"
      :choices="appetites"
      :legend="$t('profile.appetite.question')"
      :why="$t('profile.appetite.why')"
    />

    <ProfileStepSummary
      v-else
      :rows="summaryRows"
      :has-preview-failed="hasPreviewFailed"
      :has-failed="hasFailed"
      @retry-preview="refreshPreview"
    />

    <div class="mt-8 flex gap-3">
      <UButton
        v-if="stepIndex > 0"
        color="neutral"
        variant="ghost"
        size="xl"
        icon="i-lucide-arrow-left"
        @click="back"
      >
        {{ $t('profile.onboarding.back') }}
      </UButton>
      <UButton
        class="ml-auto font-semibold text-white"
        size="xl"
        :loading="isSaving"
        trailing-icon="i-lucide-arrow-right"
        @click="next"
      >
        {{
          isSaving
            ? $t('profile.onboarding.saving')
            : isLast
              ? $t('profile.onboarding.finish')
              : $t('profile.onboarding.next')
        }}
      </UButton>
    </div>
  </div>
</template>
