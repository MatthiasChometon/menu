<script setup lang="ts">
const {
  meal,
  dayKey,
  leftoverTargets = [],
} = defineProps<{
  meal: FlexedMeal;
  dayKey: DayKey;
  /** Later days sharing this slot, free to be sent this dish's leftovers. */
  leftoverTargets?: DayKey[];
}>();

const { imageOf } = useRecipes();
const { nameOf } = useFoodFormat();
const localePath = useLocalePath();
const { mealLabel, mealTimeLabel } = useMenuLabels();

const {
  isReduced,
  eaten,
  isReady,
  isExcluded,
  menuItems,
  toggleEaten,
  useLeftoverHere,
  declineLeftover,
} = useMealRow(
  (): FlexedMeal => meal,
  (): DayKey => dayKey,
  (): DayKey[] => leftoverTargets,
);
</script>

<template>
  <div class="flex flex-col gap-1">
    <div
      class="group flex items-center gap-1 rounded-2xl pr-2 transition-colors"
      :class="eaten || isExcluded ? 'opacity-60' : 'hover:bg-elevated/60'"
    >
      <NuxtLink
        :to="localePath(`/recette/${meal.recipe.id}`)"
        class="flex min-w-0 flex-1 items-center gap-3 rounded-2xl p-2 focus-visible:bg-elevated/60"
      >
        <div class="size-16 shrink-0 overflow-hidden rounded-xl">
          <UiThumb
            :src="imageOf(meal.recipe)"
            :alt="nameOf(meal.recipe)"
            icon="i-lucide-cooking-pot"
            class="transform-gpu transition-transform duration-500 will-change-transform group-hover:scale-105"
          />
        </div>

        <div class="min-w-0 flex-1">
          <p class="flex flex-wrap items-center gap-x-2 text-xs text-muted">
            <span class="font-medium text-primary">{{ mealLabel(meal.slot) }}</span>
            <span class="text-dimmed">{{ mealTimeLabel(meal.slot) }}</span>
          </p>
          <p class="truncate font-medium" :class="(eaten || isExcluded) && 'line-through'">
            {{ nameOf(meal.recipe) }}
          </p>
          <MenuMealRowFacts
            :meal="meal"
            :eaten="eaten"
            :is-ready="isReady"
            :is-reduced="isReduced"
          />
        </div>
      </NuxtLink>

      <!-- Outside the link on purpose: a button nested in an anchor is invalid,
           and tapping "eaten" must never navigate to the recipe. -->
      <UiPlainButton
        v-if="!isExcluded"
        :color="eaten ? 'primary' : 'neutral'"
        :variant="eaten ? 'soft' : 'ghost'"
        size="sm"
        square
        class="shrink-0"
        :aria-pressed="eaten"
        :aria-label="eaten ? $t('cooking.markNotEaten') : $t('cooking.markEaten')"
        @click="toggleEaten(dayKey, meal.slot)"
      >
        <UIcon :name="eaten ? 'i-lucide-check-check' : 'i-lucide-check'" class="size-4 shrink-0" />
      </UiPlainButton>

      <UiActionsMenu :items="menuItems" :label="$t('menu.flex.mealActions')" />
    </div>

    <!-- A pot from yesterday, offered rather than imposed: the plan for this
         slot stands until the reader actually picks the leftovers instead. -->
    <MenuMealRowSuggestion
      v-if="meal.flex.suggestedLeftover !== undefined"
      :suggested="meal.flex.suggestedLeftover"
      @accept="useLeftoverHere(dayKey, meal.slot)"
      @decline="declineLeftover(dayKey, meal.slot)"
    />
  </div>
</template>
