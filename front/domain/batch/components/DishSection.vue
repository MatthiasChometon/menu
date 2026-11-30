<script setup lang="ts">
const { title, hint, progresses } = defineProps<{
  title: string;
  hint: string;
  progresses: DishProgress[];
}>();

defineEmits<{ undo: [recipeId: string] }>();
</script>

<template>
  <section class="mt-10">
    <h2 class="text-xl font-bold">{{ title }}</h2>
    <p class="mt-1 text-sm text-muted">{{ hint }}</p>

    <div class="mt-4 space-y-2">
      <CookingDishRow
        v-for="progress in progresses"
        :key="progress.recipe.id"
        :progress="progress"
        @undo="$emit('undo', progress.recipe.id)"
      />
    </div>
  </section>
</template>
