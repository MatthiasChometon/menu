<script setup lang="ts">
const { t } = useNuxtApp().$i18n;

const tips = computed((): string[] => [
  t('batch.tips.start'),
  t('batch.tips.store'),
  t('batch.tips.freeze'),
]);
</script>

<template>
  <section class="rise mt-10 rounded-2xl border border-default bg-elevated/40 p-5">
    <h2 class="mb-3 flex items-center gap-2 font-bold">
      <UIcon name="i-lucide-lightbulb" class="size-5 text-primary" />
      {{ $t('batch.tips.title') }}
    </h2>
    <ul class="space-y-2">
      <li v-for="tip in tips" :key="tip" class="flex items-start gap-2.5">
        <UIcon name="i-lucide-check" class="mt-0.5 size-4 shrink-0 text-primary" />
        <span class="text-sm text-muted">{{ tip }}</span>
      </li>
    </ul>
  </section>
</template>
