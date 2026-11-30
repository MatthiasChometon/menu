<script setup lang="ts">
import { HERO_SIZES } from '../../../infrastructure/images/utils/localImages';

// The top of a recipe page: its photograph, name, time and the meals it is
// served in.
const { recipe, heroImage, servings } = defineProps<{
  recipe: Recipe;
  heroImage: string | undefined;
  servings: RecipeServing[];
}>();

const { dayLabel, mealLabel } = useMenuLabels();
const { nameOf } = useFoodFormat();
</script>

<template>
  <header class="rise space-y-4">
    <div
      class="overflow-hidden rounded-3xl"
      :class="heroImage === undefined ? 'h-32 sm:h-40' : 'aspect-[16/10]'"
    >
      <UiThumb
        :src="heroImage"
        :alt="nameOf(recipe)"
        icon="i-lucide-cooking-pot"
        rounded="rounded-3xl"
        :sizes="HERO_SIZES"
        eager
      />
    </div>

    <div class="space-y-3">
      <h1 class="text-pretty font-serif text-4xl tracking-tight">{{ nameOf(recipe) }}</h1>

      <div class="flex flex-wrap items-center gap-2">
        <UBadge color="neutral" variant="subtle" icon="i-lucide-timer">
          {{ recipe.prepMinutes }} {{ $t('recipe.minutes') }}
        </UBadge>
        <UBadge v-if="recipe.batch" color="primary" variant="subtle" icon="i-lucide-boxes">
          {{ $t('recipe.batch') }}
        </UBadge>
        <UBadge
          v-for="serving in servings"
          :key="`${serving.day}-${serving.slot}`"
          color="neutral"
          variant="outline"
        >
          {{ dayLabel(serving.day) }} · {{ mealLabel(serving.slot) }}
        </UBadge>
      </div>
    </div>
  </header>
</template>
