<script setup lang="ts">
// Step two: sign in to Carrefour. Opening the shop is what the extension reads, so
// the step turns green by itself; the reader can also vouch for it by hand.
import { SETUP_URLS } from '../constants';
import type { SetupStepState } from '../rules/setup-step';

const { state, ready, checkedAt } = defineProps<{
  state: SetupStepState;
  ready: boolean;
  checkedAt: string | undefined;
}>();

const emit = defineEmits<{
  open: [];
  confirm: [];
}>();
</script>

<template>
  <li
    class="rounded-xl border p-3 transition-colors"
    :class="state === 'active' ? 'border-primary/40 bg-primary/5' : 'border-default'"
  >
    <div class="flex items-start gap-3">
      <OrderStepBadge :step="2" :state="state" />
      <div class="min-w-0 flex-1">
        <p class="font-semibold" :class="state === 'locked' && 'text-muted'">
          {{ $t('order.setup.carrefour.title') }}
        </p>
        <p class="text-sm text-muted">{{ $t('order.setup.carrefour.desc') }}</p>

        <UButton
          v-if="state === 'active'"
          :to="SETUP_URLS.carrefourShop"
          target="_blank"
          rel="noopener noreferrer"
          icon="i-lucide-external-link"
          color="primary"
          class="mt-3 font-semibold text-white"
          @click="emit('open')"
        >
          {{ $t('order.carrefour.open') }}
          <span class="sr-only">{{ $t('accessibility.newWindow') }}</span>
        </UButton>
        <p v-if="state === 'active'" class="mt-2 text-xs text-muted">
          {{ $t('order.carrefour.confirmHint') }}
          <button type="button" class="underline" @click="emit('confirm')">
            {{ $t('order.carrefour.confirm') }}
          </button>
        </p>
        <p v-if="ready && checkedAt !== undefined" class="mt-1 text-xs text-muted">
          {{ $t('order.carrefour.checkedAt') }} {{ checkedAt }}
        </p>
      </div>
    </div>
  </li>
</template>
