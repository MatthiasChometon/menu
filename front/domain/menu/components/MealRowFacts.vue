<script setup lang="ts">
const { meal, eaten, isReady, isReduced } = defineProps<{
  meal: FlexedMeal;
  eaten: boolean;
  isReady: boolean;
  isReduced: boolean;
}>();

const { round } = useFoodFormat();
</script>

<template>
  <p class="flex flex-wrap items-center gap-x-2 text-xs text-muted">
    <span class="tabular-nums"> {{ round(meal.macros.kcal) }} {{ $t('menu.unit.kcal') }} </span>
    <span class="text-dimmed">·</span>
    <span class="tabular-nums">
      {{ round(meal.macros.protein) }} {{ $t('menu.unit.gram') }}
      {{ $t('menu.macroShort.protein') }}
    </span>
    <UiPlainBadge v-if="isReduced" color="neutral">
      {{ $t('menu.portionReduced') }}
    </UiPlainBadge>
    <!-- Only worth saying before the meal is eaten: afterwards the fridge
         no longer holds this portion. -->
    <UiPlainBadge v-if="isReady && !eaten" color="primary">
      {{ $t('cooking.inTheFridge') }}
    </UiPlainBadge>
    <UiPlainBadge v-if="meal.flex.excludedAs === 'eatingOut'" color="neutral">
      {{ $t('menu.flex.override.eatingOutBadge') }}
    </UiPlainBadge>
    <UiPlainBadge v-if="meal.flex.excludedAs === 'cheatMeal'" color="warning">
      {{ $t('menu.flex.override.cheatMealBadge') }}
    </UiPlainBadge>
    <UiPlainBadge v-if="meal.flex.isLeftover" color="primary">
      {{ $t('menu.flex.leftover.badge') }}
    </UiPlainBadge>
    <UiPlainBadge v-if="meal.flex.isSwapped" color="neutral">
      {{ $t('menu.flex.swap.badge') }}
    </UiPlainBadge>
  </p>
</template>
