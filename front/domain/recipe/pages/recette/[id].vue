<script setup lang="ts">
import { HERO_SIZES, preloadLinkOf } from '../../../../infrastructure/images/utils/localImages';
const route = useRoute();
const localePath = useLocalePath();
const { nameOf, stepsOf } = useFoodFormat();
const { imageOf, loadStepsOf } = useRecipes();

const recipeId = computed((): string => String(route.params.id));

// The catalogue carries no steps: this recipe's own chunk, and no other, is read before
// the page renders, and shipped in its payload so the browser needs no request for it.
await loadStepsOf(recipeId.value, { ship: true });

const {
  recipe,
  variant,
  portions,
  selectedId,
  isWeek,
  servings,
  portionQuantities,
  sharedQuantities,
  stepQuantities,
  portionMacros,
  seasonings,
  portionItems,
  portionLabel,
  isPersonalised,
  isLoadingEaters,
  hasEatersFailed,
  refreshEaters,
} = useRecipePage((): string => recipeId.value);

// Read once, here: a head callback runs after setup, outside the Nuxt context imageOf needs.
const heroImage = recipe.value === undefined ? undefined : imageOf(recipe.value);

useSeoMeta({ title: (): string => (recipe.value === undefined ? '' : nameOf(recipe.value)) });

// The hero photograph is the largest thing painted: asked for in the head, it
// starts downloading with the page instead of once the recipe has rendered.
if (heroImage !== undefined) {
  useHead({
    link: [preloadLinkOf(heroImage, HERO_SIZES, useImageData().localImages())],
  });
}
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 py-6">
    <UButton
      :to="localePath('/')"
      icon="i-lucide-arrow-left"
      variant="ghost"
      color="neutral"
      class="mb-4"
    >
      {{ $t('recipe.back') }}
    </UButton>

    <RecipeNotFound v-if="recipe === undefined" />

    <article v-else class="space-y-8">
      <RecipeHero :recipe="recipe" :hero-image="heroImage" :servings="servings" />

      <RecipeNoteEditor :recipe-id="recipeId" />

      <RecipeIngredientsSection
        v-if="variant !== undefined"
        v-model="selectedId"
        :portions="portions"
        :portion-items="portionItems"
        :portion-label="portionLabel"
        :is-week="isWeek"
        :is-personalised="isPersonalised"
        :has-eaters-failed="hasEatersFailed"
        :is-loading-eaters="isLoadingEaters"
        :quantities="sharedQuantities"
        @retry="() => refreshEaters()"
      />

      <section v-if="seasonings.length > 0" class="rise space-y-3" style="animation-delay: 80ms">
        <h2 class="text-xl font-bold">{{ $t('recipe.seasonings') }}</h2>
        <p class="text-sm text-muted">{{ $t('recipe.seasoningsHint') }}</p>
        <RecipeSeasoningList :seasonings="seasonings" />
      </section>

      <section v-if="variant !== undefined" class="rise space-y-3" style="animation-delay: 100ms">
        <h2 class="text-xl font-bold">{{ $t('recipe.nutrition') }}</h2>
        <RecipeNutritionFacts :macros="portionMacros" />
      </section>

      <section v-if="variant !== undefined" class="rise space-y-3" style="animation-delay: 120ms">
        <h2 class="text-xl font-bold">{{ $t('recipe.micro.title') }}</h2>
        <RecipeMicroHighlights :quantities="portionQuantities" />
      </section>

      <section class="rise space-y-3" style="animation-delay: 140ms">
        <h2 class="text-xl font-bold">{{ $t('recipe.steps') }}</h2>
        <RecipeStepList
          :steps="stepsOf(recipe)"
          :quantities="stepQuantities"
          :recipe-name="nameOf(recipe)"
        />
      </section>
    </article>
  </div>
</template>
