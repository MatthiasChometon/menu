<script setup lang="ts">
// The ingredients of a recipe page: the portion choice, the notices that say
// whose quantities these are, and the list itself.
const {
  portions,
  portionItems,
  portionLabel,
  isWeek,
  isPersonalised,
  hasEatersFailed,
  isLoadingEaters,
  quantities,
} = defineProps<{
  portions: number;
  portionItems: SelectItem[];
  portionLabel: (count: number) => string;
  isWeek: boolean;
  isPersonalised: boolean;
  hasEatersFailed: boolean;
  isLoadingEaters: boolean;
  quantities: SharedQuantity[];
}>();
const selectedId = defineModel<string>({ required: true });
const emit = defineEmits<{ retry: [] }>();
</script>

<template>
  <section class="rise space-y-3" style="animation-delay: 60ms">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h2 class="text-xl font-bold">{{ $t('recipe.ingredients') }}</h2>
      <USelect
        v-if="portions > 1"
        v-model="selectedId"
        :items="portionItems"
        value-key="value"
        :aria-label="$t('recipe.portionChoice')"
        size="sm"
      />
    </div>
    <p class="text-sm text-muted">{{ $t('recipe.raw') }}</p>
    <!-- The recipe is still shown, as written, but the reader must know it is
         not weighed for them: the quantities below would otherwise pass for
         their own. -->
    <UAlert
      v-if="hasEatersFailed"
      class="mb-3"
      role="alert"
      color="error"
      variant="subtle"
      icon="i-lucide-triangle-alert"
      :title="$t('recipe.portionsFailed')"
    >
      <template #actions>
        <UButton color="error" variant="subtle" @click="() => emit('retry')">
          {{ $t('recipe.retry') }}
        </UButton>
      </template>
    </UAlert>
    <UAlert
      v-if="isWeek"
      class="mb-3"
      color="primary"
      variant="subtle"
      icon="i-lucide-boxes"
      :title="`${$t('recipe.cookingFor')} ${portions} ${portionLabel(portions)}`"
      :description="$t('recipe.cookingForHint')"
    />
    <UAlert
      v-if="isPersonalised"
      class="mb-3"
      color="primary"
      variant="subtle"
      icon="i-lucide-user-round-check"
      :title="$t('profile.scaled.notice')"
    />
    <!-- Weights are what somebody puts on a scale. Showing the recipe's
         own grammes and correcting them a moment later invites weighing
         the wrong amount. -->
    <div v-if="isLoadingEaters" class="space-y-2">
      <USkeleton v-for="row in 5" :key="row" class="h-10 rounded-lg" />
      <span class="sr-only">{{ $t('accessibility.loading') }}</span>
    </div>
    <RecipeIngredientList v-else :quantities="quantities" />
  </section>
</template>
