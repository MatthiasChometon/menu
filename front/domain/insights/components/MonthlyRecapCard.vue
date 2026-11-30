<script setup lang="ts">
const canvasRef = useTemplateRef<HTMLCanvasElement>('canvas');
const localePath = useLocalePath();
const {
  recap,
  hasEntriesFailed,
  hasHistoryFailed,
  refreshEntries,
  dismissFailure,
  hasFailed,
  isSharing,
  canShareFiles,
  onDownload,
  onShare,
} = useMonthlyRecapCardView(canvasRef);
</script>

<template>
  <section class="rise rounded-2xl border border-default bg-elevated/40 p-4 sm:p-5">
    <h2 class="mb-1 text-lg font-semibold">{{ $t('insights.recap.title') }}</h2>
    <p class="mb-4 text-sm text-muted">{{ $t('insights.recap.lead') }}</p>

    <!-- Not the empty invitation: "not enough data" would be wrong to tell
         somebody whose weigh-ins are merely not loaded. -->
    <UAlert
      v-if="hasEntriesFailed"
      role="alert"
      color="error"
      variant="subtle"
      icon="i-lucide-triangle-alert"
      :title="$t('insights.recap.loadFailed')"
    >
      <template #actions>
        <UButton color="error" variant="subtle" @click="refreshEntries">
          {{ $t('insights.recap.retry') }}
        </UButton>
      </template>
    </UAlert>

    <UAlert
      v-else-if="hasHistoryFailed"
      role="alert"
      color="error"
      variant="subtle"
      icon="i-lucide-triangle-alert"
      :title="$t('insights.recap.historyFailed')"
    >
      <template #actions>
        <UButton color="error" variant="subtle" @click="dismissFailure">
          {{ $t('insights.recap.dismiss') }}
        </UButton>
      </template>
    </UAlert>

    <div
      v-else-if="recap === undefined"
      class="rounded-xl border border-dashed border-default p-6 text-center"
    >
      <UIcon name="i-lucide-image" class="mx-auto size-8 text-dimmed" aria-hidden="true" />
      <p class="mt-3 text-sm text-muted">{{ $t('insights.recap.empty') }}</p>
      <div class="mt-4 flex flex-wrap justify-center gap-2">
        <UButton :to="localePath('/poids')" size="sm" variant="outline" color="neutral">
          {{ $t('insights.recap.ctaWeight') }}
        </UButton>
        <UButton :to="localePath('/')" size="sm" variant="outline" color="neutral">
          {{ $t('insights.recap.ctaWeek') }}
        </UButton>
      </div>
    </div>

    <div v-else class="flex flex-col items-center gap-4">
      <canvas
        ref="canvas"
        width="1080"
        height="1350"
        class="w-full max-w-xs rounded-3xl border border-default shadow-sm"
        role="img"
        :aria-label="$t('insights.recap.cardAlt')"
      />

      <div class="flex flex-wrap justify-center gap-2">
        <UButton icon="i-lucide-download" variant="outline" color="neutral" @click="onDownload">
          {{ $t('insights.recap.download') }}
        </UButton>
        <ClientOnly>
          <UButton
            v-if="canShareFiles()"
            icon="i-lucide-share-2"
            :loading="isSharing"
            class="text-white"
            @click="onShare"
          >
            {{ $t('insights.recap.share') }}
          </UButton>
        </ClientOnly>
      </div>

      <p v-if="hasFailed" role="alert" class="text-center text-sm text-error">
        {{ $t('insights.recap.failed') }}
      </p>
    </div>
  </section>
</template>
