<script setup lang="ts">
import { DISH_FILTERS } from '../constants';

const filter = defineModel<DishFilter>({ required: true });

const { filterLabel } = usePlannerLabels();
</script>

<template>
  <div class="mt-4 flex flex-wrap gap-2">
    <UButton
      v-for="entry in DISH_FILTERS"
      :key="entry"
      size="xs"
      :variant="filter === entry ? 'solid' : 'outline'"
      :color="filter === entry ? 'primary' : 'neutral'"
      :class="filter === entry && 'text-white'"
      @click="filter = entry"
    >
      {{ filterLabel(entry) }}
    </UButton>
  </div>
</template>
