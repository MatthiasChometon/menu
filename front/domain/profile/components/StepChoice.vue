<script setup lang="ts" generic="Value extends string">
import type { Choice } from '../composables/useProfileChoices';

// One question answered by picking a card, optionally followed by why it is asked.
const { choices, legend, why } = defineProps<{
  choices: Choice<Value>[];
  legend: string;
  why?: string;
}>();

const model = defineModel<Value | undefined>({ required: true });
</script>

<template>
  <div v-if="why !== undefined">
    <ProfileChoiceGroup v-model="model" :choices="choices" :legend="legend" />
    <p class="mt-3 text-sm text-muted">{{ why }}</p>
  </div>
  <ProfileChoiceGroup v-else v-model="model" :choices="choices" :legend="legend" />
</template>
