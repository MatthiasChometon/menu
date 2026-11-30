<script setup lang="ts">
import { appendedTo, blankRow, removedAt } from '../rules/recipe-form';
import type { IngredientRow } from '../types/recipe-form.type';

// The ingredient lines of the recipe sheet: pick a food, weigh it, add or
// drop a line. The sheet owns the rows; this only edits them.
const rows = defineModel<IngredientRow[]>({ required: true });

const { foods } = useFoods();
const { nameOf } = useFoodFormat();
const { t } = useNuxtApp().$i18n;
const { maxIngredients, maxGramsPerIngredient } = useCustomCatalogConstraints().recipe;

const foodItems = computed((): SelectItem[] =>
  Object.values(foods)
    .map((food): SelectItem => ({ label: nameOf(food), value: food.id }))
    .sort((left, right): number => left.label.localeCompare(right.label)),
);

const addRow = (): void => {
  rows.value = appendedTo(rows.value, blankRow(), maxIngredients);
};

const removeRow = (index: number): void => {
  rows.value = removedAt(rows.value, index);
};
</script>

<template>
  <fieldset class="flex flex-col gap-2">
    <legend class="mb-1 text-sm font-medium">{{ t('library.myRecipes.ingredients') }}</legend>

    <div v-for="(row, index) in rows" :key="index" class="flex items-center gap-2">
      <USelectMenu
        v-model="row.foodId"
        :items="foodItems"
        value-key="value"
        searchable
        :placeholder="t('library.myRecipes.ingredientPlaceholder')"
        class="min-w-0 flex-1"
      />
      <UInput
        v-model.number="row.grams"
        type="number"
        min="1"
        :max="maxGramsPerIngredient"
        class="w-24 shrink-0"
      >
        <template #trailing>
          <span class="text-sm text-muted">{{ t('library.myRecipes.gramsUnit') }}</span>
        </template>
      </UInput>
      <UButton
        icon="i-lucide-x"
        variant="ghost"
        color="neutral"
        size="sm"
        :disabled="rows.length <= 1"
        :aria-label="t('library.myRecipes.removeIngredient')"
        @click="removeRow(index)"
      />
    </div>

    <UButton
      icon="i-lucide-plus"
      variant="soft"
      color="neutral"
      size="sm"
      class="self-start"
      :disabled="rows.length >= maxIngredients"
      @click="addRow"
    >
      {{ t('library.myRecipes.addIngredient') }}
    </UButton>
  </fieldset>
</template>
