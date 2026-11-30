<script setup lang="ts">
const {
  steps,
  quantities = [],
  showWakeLockToggle = true,
  recipeName,
} = defineProps<{
  steps: string[];
  quantities?: FoodQuantity[];
  /** Off inside kitchen mode: that screen already holds one lock for every
   *  dish, and a second toggle per card would only invite confusion. */
  showWakeLockToggle?: boolean;
  /** Names the timer a step arms, so the timer board reads "Riz · cuire…"
   *  rather than one anonymous countdown among several. */
  recipeName?: string;
}>();

const {
  doneSteps,
  allDone,
  progress,
  amountOf,
  isDone,
  isArmed,
  toggleStep,
  resetSteps,
  armTimer,
} = useStepList(
  (): string[] => steps,
  (): FoodQuantity[] => quantities,
  (): string | undefined => recipeName,
);
const { isSupported, isActive, request, release } = useWakeLock();

const toggleCookMode = async (): Promise<void> => {
  if (isActive.value) await release();
  else await request('screen');
};

onBeforeUnmount(async (): Promise<void> => {
  if (isActive.value) await release();
});
</script>

<template>
  <div class="space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <!-- Whether the screen can be kept awake is only knowable in the browser,
           so the server has no way to render this button the same way. -->
      <ClientOnly>
        <UButton
          v-if="isSupported && showWakeLockToggle"
          :icon="isActive ? 'i-lucide-lightbulb' : 'i-lucide-lightbulb-off'"
          :color="isActive ? 'primary' : 'neutral'"
          :variant="isActive ? 'solid' : 'outline'"
          :aria-pressed="isActive"
          size="sm"
          :class="isActive && 'text-white'"
          @click="toggleCookMode"
        >
          {{ $t('recipe.cookMode') }}
        </UButton>
      </ClientOnly>
      <UButton
        v-if="doneSteps.size > 0"
        icon="i-lucide-rotate-ccw"
        variant="ghost"
        color="neutral"
        size="sm"
        @click="resetSteps"
      >
        {{ $t('recipe.resetSteps') }}
      </UButton>
    </div>
    <ClientOnly>
      <p v-if="isSupported && isActive && showWakeLockToggle" class="text-xs text-muted">
        {{ $t('recipe.cookModeHint') }}
      </p>
    </ClientOnly>

    <!-- The invitation to tick has to be explicit: nothing about a paragraph of
         text says it can be tapped, and the counter gives the tap a purpose. -->
    <div class="space-y-2">
      <div class="flex items-center justify-between gap-3 text-sm">
        <p class="flex items-center gap-1.5 text-muted">
          <UIcon name="i-lucide-pointer" class="size-4 shrink-0" aria-hidden="true" />
          <span>{{ allDone ? $t('recipe.allStepsDone') : $t('recipe.stepsHint') }}</span>
        </p>
        <p
          class="shrink-0 font-semibold tabular-nums"
          :class="allDone ? 'text-primary' : 'text-muted'"
        >
          {{ doneSteps.size }} / {{ steps.length }}
        </p>
      </div>
      <div class="h-1.5 overflow-hidden rounded-full bg-elevated" aria-hidden="true">
        <div
          class="h-full rounded-full bg-primary transition-[width] duration-300"
          :style="{ width: `${progress}%` }"
        />
      </div>
    </div>

    <ol class="space-y-2.5">
      <RecipeStepItem
        v-for="(step, index) in steps"
        :key="step"
        :step="step"
        :index="index"
        :is-done="isDone(index)"
        :is-armed="isArmed(index)"
        :amount-of="amountOf"
        @toggle="toggleStep(index)"
        @arm="armTimer(index, step)"
      />
    </ol>
  </div>
</template>
