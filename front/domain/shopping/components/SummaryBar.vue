<script setup lang="ts">
import { pickedPercentOf } from '../rules/basket';

// The sticky card at the top of the list: how many lines are ticked off, what
// is left to pay, and the share and reset actions.
const { pickedCount, totalLines, remainingTotal, isSharing } = defineProps<{
  pickedCount: number;
  totalLines: number;
  remainingTotal: number;
  isSharing: boolean;
}>();
const emit = defineEmits<{ share: []; reset: [] }>();
</script>

<template>
  <div
    class="rise sticky top-[4.25rem] z-30 mt-4 rounded-2xl border border-default bg-default/90 p-4 backdrop-blur-lg"
    style="animation-delay: 60ms"
  >
    <div class="flex items-center justify-between gap-4">
      <div class="min-w-0">
        <p class="text-sm tabular-nums text-muted">
          {{ pickedCount }} / {{ totalLines }} {{ $t('shopping.progress') }}
        </p>
        <p class="text-xl font-black tabular-nums">
          {{ Math.round(remainingTotal) }} €
          <span class="text-xs font-medium text-dimmed">{{ $t('shopping.total') }}</span>
        </p>
      </div>
      <div class="flex shrink-0 items-center gap-1">
        <UButton
          v-if="totalLines > 0"
          icon="i-lucide-share-2"
          variant="ghost"
          color="neutral"
          size="sm"
          :loading="isSharing"
          @click="emit('share')"
        >
          {{ $t('shopping.share.button') }}
        </UButton>
        <UButton
          v-if="pickedCount > 0"
          icon="i-lucide-rotate-ccw"
          variant="ghost"
          color="neutral"
          size="sm"
          @click="emit('reset')"
        >
          {{ $t('shopping.reset') }}
        </UButton>
      </div>
    </div>
    <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-elevated">
      <div
        class="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
        :style="{
          width: `${pickedPercentOf(pickedCount, totalLines)}%`,
        }"
      />
    </div>
  </div>
</template>
