<script setup lang="ts">
import type { TrainingType } from '#gql/default';
import { TRAINING_DAY_CHOICES } from '../constants';
import type { Choice } from '../composables/useProfileChoices';

const { trainingTypes } = defineProps<{ trainingTypes: Choice<TrainingType>[] }>();

const days = defineModel<number>('days', { required: true });
const type = defineModel<TrainingType | undefined>('type', { required: true });
</script>

<template>
  <fieldset>
    <legend class="mb-4 text-xl font-bold sm:text-2xl">
      {{ $t('profile.training.question') }}
    </legend>
    <UFormField :label="$t('profile.training.days')" class="mb-5">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="day in TRAINING_DAY_CHOICES"
          :key="day"
          :variant="days === day ? 'solid' : 'outline'"
          :color="days === day ? 'primary' : 'neutral'"
          size="lg"
          class="w-12 justify-center"
          :aria-pressed="days === day"
          @click="days = day"
        >
          {{ day }}
        </UButton>
      </div>
    </UFormField>

    <ProfileChoiceGroup
      v-if="days > 0"
      v-model="type"
      :choices="trainingTypes"
      :legend="$t('profile.training.type')"
    />
  </fieldset>
</template>
