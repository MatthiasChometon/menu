<script setup lang="ts">
const { tasks } = defineProps<{ tasks: BatchTask[] }>();

defineEmits<{ done: [recipeId: string]; skip: [recipeId: string] }>();
</script>

<template>
  <section v-if="tasks.length > 0" class="mt-10">
    <h2 class="text-xl font-bold">{{ $t('batch.toCook') }}</h2>
    <p class="mt-1 text-sm text-muted">{{ $t('cooking.toCookHint') }}</p>
    <p class="mt-1 text-sm text-dimmed">{{ $t('batch.raw') }}</p>

    <div class="mt-4 space-y-4">
      <BatchTask
        v-for="(task, index) in tasks"
        :key="task.recipe.id"
        :task="task"
        :index="index"
        @done="$emit('done', task.recipe.id)"
        @skip="$emit('skip', task.recipe.id)"
      />
    </div>
  </section>

  <section
    v-else
    class="mt-8 flex flex-col items-center gap-2 rounded-2xl border border-default bg-elevated/40 py-10 text-center"
  >
    <UIcon name="i-lucide-party-popper" class="size-9 text-primary" />
    <p class="font-bold">{{ $t('cooking.sessionDone') }}</p>
    <p class="max-w-sm text-sm text-muted">{{ $t('cooking.sessionDoneHint') }}</p>
  </section>
</template>
