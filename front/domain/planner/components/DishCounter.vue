<script setup lang="ts">
const { count, limits, isComplete, isFull } = defineProps<{
  count: number;
  limits: { min: number; max: number };
  isComplete: boolean;
  isFull: boolean;
}>();
</script>

<template>
  <!-- The requirement stated before the choice, not after a refusal: how many
       are needed, how many are allowed, and how far along you are. -->
  <div class="mt-4 flex min-h-6 flex-wrap items-center gap-x-3 gap-y-1">
    <div class="flex items-center gap-1.5" :aria-label="$t('planner.chosen')">
      <span
        v-for="slot in limits.max"
        :key="slot"
        class="size-3 rounded-full border-2 transition-colors"
        :class="[
          slot <= count ? 'border-primary bg-primary' : 'border-muted',
          slot <= limits.min && slot > count ? 'border-error' : '',
        ]"
        aria-hidden="true"
      />
    </div>
    <!-- Red is for something gone wrong. Arriving on a step having chosen
         nothing is not a mistake, and painting the count, the floor and the
         button's reason all in red said the same reproach three times over.
         The floor is a direction until the step is left, and the count only
         turns colour to say the step is settled. -->
    <p class="text-sm">
      <span class="font-bold tabular-nums" :class="isComplete ? 'text-primary' : ''">
        {{ count }}
      </span>
      <span class="text-muted"> / {{ limits.max }} {{ $t('planner.chosen') }}</span>
    </p>
    <p v-if="!isComplete" class="text-sm text-muted">
      {{ $t('planner.needAtLeast') }} {{ limits.min }}
    </p>
    <p v-else-if="isFull" class="text-sm text-muted">{{ $t('planner.maxReached') }}</p>
  </div>
</template>
