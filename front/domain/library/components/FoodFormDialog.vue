<script setup lang="ts">
import type { CustomFood } from '../../customCatalog/types/customCatalog.type';

// Creates or edits one of the reader's own foods; the sheet and its validation
// live in `useFoodForm`.
const { food } = defineProps<{ food?: CustomFood }>();
const open = defineModel<boolean>({ required: true });

const { t } = useNuxtApp().$i18n;
const { maxNameLength, maxKcal, maxMacro, maxPricePerKg } = useCustomCatalogConstraints().food;
const { isEditing, draft, isSaving, saveFailed, isValid, submit } = useFoodForm(
  (): CustomFood | undefined => food,
  open,
);
</script>

<template>
  <UModal
    v-model:open="open"
    :title="isEditing ? t('library.myFoods.editTitle') : t('library.myFoods.createTitle')"
  >
    <template #body>
      <form class="flex flex-col gap-4" @submit.prevent="submit">
        <UFormField :label="t('library.myFoods.name')" required>
          <UInput
            v-model="draft.name"
            :maxlength="maxNameLength"
            autofocus
            :placeholder="t('library.myFoods.namePlaceholder')"
            class="w-full"
          />
        </UFormField>

        <p class="text-xs text-muted">{{ t('library.myFoods.per100g') }}</p>

        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <UFormField :label="t('library.myFoods.kcal')">
            <UInput v-model.number="draft.kcal" type="number" min="0" :max="maxKcal" />
          </UFormField>
          <UFormField :label="t('library.myFoods.protein')">
            <UInput v-model.number="draft.protein" type="number" min="0" :max="maxMacro" />
          </UFormField>
          <UFormField :label="t('library.myFoods.fat')">
            <UInput v-model.number="draft.fat" type="number" min="0" :max="maxMacro" />
          </UFormField>
          <UFormField :label="t('library.myFoods.carbs')">
            <UInput v-model.number="draft.carbs" type="number" min="0" :max="maxMacro" />
          </UFormField>
          <UFormField :label="t('library.myFoods.fiber')">
            <UInput v-model.number="draft.fiber" type="number" min="0" :max="maxMacro" />
          </UFormField>
          <UFormField :label="t('library.myFoods.pricePerKg')">
            <UInput v-model.number="draft.pricePerKg" type="number" min="0" :max="maxPricePerKg" />
          </UFormField>
        </div>

        <UAlert
          v-if="saveFailed"
          role="alert"
          color="error"
          variant="subtle"
          icon="i-lucide-triangle-alert"
          :title="t('library.myFoods.saveFailed')"
        />
      </form>
    </template>

    <template #footer>
      <div class="flex justify-end gap-2">
        <UButton variant="ghost" color="neutral" @click="open = false">
          {{ t('library.myFoods.cancel') }}
        </UButton>
        <UButton :disabled="!isValid" :loading="isSaving" @click="submit">
          {{ t('library.myFoods.save') }}
        </UButton>
      </div>
    </template>
  </UModal>
</template>
