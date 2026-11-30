<script setup lang="ts">
const { groups, showCompleteHint } = defineProps<{
  groups: readonly RecipeSlot[];
  showCompleteHint: boolean;
}>();

defineEmits<{ complete: [] }>();
</script>

<template>
  <div>
    <div class="space-y-10">
      <LazyPlannerDishPicker
        v-for="group in groups"
        :key="group"
        :group="group"
        hydrate-on-interaction
      />
    </div>

    <!-- Under the cards on purpose: it vanishes on the first pick, and
         vanishing above the grid moved every dish out from under the
         finger. -->
    <div v-if="showCompleteHint" class="mt-5 rounded-2xl border border-default p-4">
      <p class="text-sm text-muted">{{ $t('planner.completeHint') }}</p>
      <UButton
        class="mt-3"
        icon="i-lucide-wand-sparkles"
        variant="outline"
        @click="$emit('complete')"
      >
        {{ $t('planner.complete') }}
      </UButton>
    </div>
  </div>
</template>
