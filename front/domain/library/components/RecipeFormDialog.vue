<script setup lang="ts">
import type { CustomRecipe } from '../../customCatalog/types/customCatalog.type';

// Creates or edits one of the reader's own recipes; the sheet and its
// validation live in `useRecipeForm`.
const { recipe } = defineProps<{ recipe?: CustomRecipe }>();
const open = defineModel<boolean>({ required: true });

const { t } = useNuxtApp().$i18n;
const { maxNameLength, maxPrepMinutes } = useCustomCatalogConstraints().recipe;
const {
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
} = useRecipeForm((): CustomRecipe | undefined => recipe, open);
</script>

<template>
  <UModal
    v-model:open="open"
    :title="isEditing ? t('library.myRecipes.editTitle') : t('library.myRecipes.createTitle')"
    :ui="{ content: 'sm:max-w-2xl' }"
  >
    <template #body>
      <form class="flex flex-col gap-5" @submit.prevent="submit">
        <div class="grid gap-4 sm:grid-cols-[2fr_1fr]">
          <UFormField :label="t('library.myRecipes.name')" required>
            <UInput
              v-model="name"
              :maxlength="maxNameLength"
              autofocus
              :placeholder="t('library.myRecipes.namePlaceholder')"
              class="w-full"
            />
          </UFormField>
          <UFormField :label="t('library.myRecipes.slotLabel')">
            <USelect v-model="slot" :items="slotItems" value-key="value" class="w-full" />
          </UFormField>
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          <UFormField :label="t('library.myRecipes.prepMinutes')">
            <UInput v-model.number="prepMinutes" type="number" min="0" :max="maxPrepMinutes" />
          </UFormField>
          <UFormField :label="t('library.myRecipes.batch')">
            <USwitch v-model="batch" :label="t('library.myRecipes.batchHint')" />
          </UFormField>
        </div>

        <LibraryIngredientRowsEditor v-model="rows" />

        <div v-if="quantities.length > 0" class="space-y-2">
          <p class="text-sm text-muted">{{ t('library.myRecipes.autoMacros') }}</p>
          <RecipeNutritionFacts :macros="macros" />
        </div>

        <LibraryStepsEditor v-model="steps" />

        <UAlert
          v-if="saveFailed"
          role="alert"
          color="error"
          variant="subtle"
          icon="i-lucide-triangle-alert"
          :title="t('library.myRecipes.saveFailed')"
        />
      </form>
    </template>

    <template #footer>
      <div class="flex justify-end gap-2">
        <UButton variant="ghost" color="neutral" @click="open = false">
          {{ t('library.myRecipes.cancel') }}
        </UButton>
        <UButton :disabled="!isValid" :loading="isSaving" @click="submit">
          {{ t('library.myRecipes.save') }}
        </UButton>
      </div>
    </template>
  </UModal>
</template>
