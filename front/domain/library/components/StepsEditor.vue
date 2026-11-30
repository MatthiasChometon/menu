<script setup lang="ts">
import { appendedTo, removedAt } from '../rules/recipe-form';

// The method of the recipe sheet: one text area per step, add or drop a step.
// The sheet owns the steps; this only edits them.
const steps = defineModel<string[]>({ required: true });

const { t } = useNuxtApp().$i18n;
const { maxSteps, maxStepLength } = useCustomCatalogConstraints().recipe;

const addStep = (): void => {
  steps.value = appendedTo(steps.value, '', maxSteps);
};

const removeStep = (index: number): void => {
  steps.value = removedAt(steps.value, index);
};
</script>

<template>
  <fieldset class="flex flex-col gap-2">
    <legend class="mb-1 text-sm font-medium">{{ t('library.myRecipes.steps') }}</legend>

    <div v-for="(_step, index) in steps" :key="index" class="flex items-start gap-2">
      <UTextarea
        v-model="steps[index]"
        :maxlength="maxStepLength"
        :rows="2"
        :placeholder="t('library.myRecipes.stepPlaceholder')"
        class="w-full flex-1"
      />
      <UButton
        icon="i-lucide-x"
        variant="ghost"
        color="neutral"
        size="sm"
        :disabled="steps.length <= 1"
        :aria-label="t('library.myRecipes.removeStep')"
        @click="removeStep(index)"
      />
    </div>

    <UButton
      icon="i-lucide-plus"
      variant="soft"
      color="neutral"
      size="sm"
      class="self-start"
      :disabled="steps.length >= maxSteps"
      @click="addStep"
    >
      {{ t('library.myRecipes.addStep') }}
    </UButton>
  </fieldset>
</template>
