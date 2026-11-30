<script setup lang="ts">
const age = defineModel<number>('age', { required: true });
const heightCm = defineModel<number>('heightCm', { required: true });
const weightKg = defineModel<number>('weightKg', { required: true });
</script>

<template>
  <fieldset>
    <legend class="mb-4 text-xl font-bold sm:text-2xl">{{ $t('profile.body.question') }}</legend>
    <div class="grid gap-4">
      <UFormField :label="$t('profile.body.age')">
        <UInput
          v-model.number="age"
          type="number"
          inputmode="numeric"
          size="xl"
          :ui="{ trailing: 'pointer-events-none' }"
        >
          <template #trailing>
            <span class="text-sm text-muted">{{ $t('profile.body.ageUnit') }}</span>
          </template>
        </UInput>
      </UFormField>
      <UFormField :label="$t('profile.body.heightCm')">
        <UInput v-model.number="heightCm" type="number" inputmode="numeric" size="xl">
          <template #trailing>
            <span class="text-sm text-muted">{{ $t('profile.body.heightUnit') }}</span>
          </template>
        </UInput>
      </UFormField>
      <UFormField :label="$t('profile.body.weightKg')">
        <UInput v-model.number="weightKg" type="number" inputmode="numeric" size="xl">
          <template #trailing>
            <span class="text-sm text-muted">{{ $t('profile.body.weightUnit') }}</span>
          </template>
        </UInput>
      </UFormField>
    </div>
  </fieldset>
</template>
