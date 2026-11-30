<script setup lang="ts">
import type { MeasurementsInput } from '#gql';

// Filling somebody in takes over the section: first their name, on its own, then
// the same wizard as the reader's own profile.
const { answers, save } = defineProps<{
  answers: MeasurementsInput | undefined;
  save: (answers: MeasurementsInput) => Promise<unknown>;
}>();

defineEmits<{ cancel: []; saved: [] }>();

const name = defineModel<string>('name', { required: true });

const isNaming = ref(true);
</script>

<template>
  <div class="rounded-2xl border border-default p-4 sm:p-5">
    <div v-if="isNaming">
      <UFormField :label="$t('profile.household.name')" class="mb-5">
        <UInput
          v-model="name"
          size="xl"
          autofocus
          :placeholder="$t('profile.household.namePlaceholder')"
          @keyup.enter="name.trim() !== '' && (isNaming = false)"
        />
      </UFormField>

      <div class="flex gap-3">
        <UButton color="neutral" variant="ghost" size="xl" @click="$emit('cancel')">
          {{ $t('profile.household.cancel') }}
        </UButton>
        <UButton
          class="ml-auto font-semibold text-white"
          size="xl"
          trailing-icon="i-lucide-arrow-right"
          :disabled="name.trim() === ''"
          @click="isNaming = false"
        >
          {{ $t('profile.household.continue') }}
        </UButton>
      </div>
    </div>

    <div v-else>
      <p class="mb-5 font-semibold">
        {{ $t('profile.household.answersFor', { name: name.trim() }) }}
      </p>
      <ProfileForm :initial="answers" :save="save" @saved="$emit('saved')" />
    </div>
  </div>
</template>
