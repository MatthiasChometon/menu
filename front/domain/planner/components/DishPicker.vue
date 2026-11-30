<script setup lang="ts">
const { group } = defineProps<{ group: RecipeSlot }>();

const planner = usePlanner();
const { isChosen, toggleDish, pickAtRandom } = planner;
const { groupLabel, groupHint } = usePlannerLabels();
const {
  filter,
  hasFilters,
  dishes,
  chosenRecipes,
  count,
  recommended,
  markOf,
  preview,
  isPreviewOpen,
  limits,
  isComplete,
  isFull,
  isLocked,
} = useDishPicker(planner, (): RecipeSlot => group);
const { nameOf } = useFoodFormat();
</script>

<template>
  <section>
    <div class="flex flex-wrap items-center gap-3">
      <div class="min-w-0 flex-1">
        <h2 class="text-2xl font-black tracking-tight">{{ groupLabel(group) }}</h2>
        <p class="mt-1 text-sm text-muted">{{ groupHint(group) }}</p>
      </div>
      <UButton
        icon="i-lucide-shuffle"
        variant="outline"
        color="neutral"
        size="sm"
        class="shrink-0"
        @click="pickAtRandom(group)"
      >
        {{ $t('planner.random') }}
      </UButton>
    </div>

    <PlannerDishFilters v-if="hasFilters" v-model="filter" />

    <PlannerDishCounter
      :count="count"
      :limits="limits"
      :is-complete="isComplete"
      :is-full="isFull"
    />

    <!-- Always drawn, emptied rather than removed: hiding the whole line when
         the group fills up pulled the cards twenty-four pixels up, right as a
         finger was heading for the next one. -->
    <p class="mt-2 flex min-h-4 items-center gap-1.5 text-xs text-muted">
      <template v-if="!isFull">
        <UIcon name="i-lucide-sparkles" class="size-3.5 shrink-0 text-primary" />
        {{ $t('planner.balance.hint') }}
      </template>
    </p>

    <PlannerSelectionBalance />

    <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
      <PlannerDishCard
        v-for="dish in dishes"
        :key="dish.id"
        :dish="dish"
        :is-chosen="isChosen(group, dish.id)"
        :is-locked="isLocked(dish.id)"
        :mark="recommended.has(dish.id) ? markOf(dish.id) : undefined"
        @toggle="toggleDish(group, dish.id)"
        @preview="preview = dish"
      />
    </div>

    <p v-if="dishes.length === 0" class="mt-6 text-center text-sm text-muted">
      {{ $t('planner.filter.none') }}
    </p>

    <LazyPlannerDishDetail
      v-if="preview !== undefined"
      v-model="isPreviewOpen"
      :recipe="preview"
      :group="group"
    />
    <!-- What is already chosen, at a glance and removable, without hunting for
         it among the cards. -->
    <div v-if="chosenRecipes.length > 0" class="mt-4 flex flex-wrap gap-2">
      <UButton
        v-for="dish in chosenRecipes"
        :key="dish.id"
        trailing-icon="i-lucide-x"
        color="primary"
        variant="soft"
        size="xs"
        @click="toggleDish(group, dish.id)"
      >
        {{ nameOf(dish) }}
      </UButton>
    </div>
  </section>
</template>
