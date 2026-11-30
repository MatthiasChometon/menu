<script setup lang="ts">
import type { ProfileSummaryRow } from '../composables/useProfileForm';

const { rows, hasPreviewFailed, hasFailed } = defineProps<{
  rows: ProfileSummaryRow[];
  hasPreviewFailed: boolean;
  hasFailed: boolean;
}>();

defineEmits<{ retryPreview: [] }>();
</script>

<template>
  <section>
    <h2 class="mb-1 text-xl font-bold sm:text-2xl">{{ $t('profile.summary.question') }}</h2>
    <p class="mb-5 text-muted">{{ $t('profile.summary.lead') }}</p>

    <dl v-if="rows.length > 0" class="grid gap-2">
      <div
        v-for="row in rows"
        :key="row.label"
        class="flex items-baseline justify-between rounded-xl border border-default bg-elevated/40 px-4 py-3"
      >
        <dt class="text-muted">{{ row.label }}</dt>
        <dd class="text-lg font-bold tabular-nums">{{ row.value }}</dd>
      </div>
    </dl>
    <UAlert
      v-else-if="hasPreviewFailed"
      role="alert"
      color="error"
      variant="subtle"
      icon="i-lucide-triangle-alert"
      :title="$t('profile.summary.previewFailed')"
    >
      <template #actions>
        <UButton color="error" variant="subtle" @click="$emit('retryPreview')">
          {{ $t('profile.retry') }}
        </UButton>
      </template>
    </UAlert>
    <div v-else class="grid gap-2">
      <USkeleton v-for="row in 5" :key="row" class="h-12 rounded-xl" />
    </div>

    <UAlert
      v-if="hasFailed"
      role="alert"
      class="mt-4"
      color="error"
      variant="subtle"
      icon="i-lucide-triangle-alert"
      :title="$t('profile.settings.error')"
    />
  </section>
</template>
