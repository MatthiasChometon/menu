<script setup lang="ts">
const { tasks } = defineProps<{ tasks: BatchTask[] }>();

const { nameOf } = useFoodFormat();
const localePath = useLocalePath();
</script>

<template>
  <section class="mt-10">
    <h2 class="text-xl font-bold">{{ $t('batch.fresh') }}</h2>
    <p class="mt-1 text-sm text-muted">{{ $t('batch.freshHint') }}</p>

    <ul class="mt-4 grid gap-2 sm:grid-cols-2">
      <li
        v-for="task in tasks"
        :key="task.recipe.id"
        class="flex items-center gap-3 rounded-2xl border border-default p-3"
      >
        <UIcon name="i-lucide-flame" class="size-4 shrink-0 text-primary" />
        <NuxtLink
          :to="localePath(`/recette/${task.recipe.id}`)"
          class="min-w-0 flex-1 truncate text-sm font-medium hover:underline"
        >
          {{ nameOf(task.recipe) }}
        </NuxtLink>
        <span class="shrink-0 text-xs tabular-nums text-muted">
          {{ task.minutes }} {{ $t('batch.minutes') }}
        </span>
      </li>
    </ul>
  </section>
</template>
