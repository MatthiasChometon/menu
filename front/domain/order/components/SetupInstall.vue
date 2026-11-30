<script setup lang="ts">
// Step one: install the extension. Pairing happens by itself once it is seen, so
// this only shows where the reader stands, with no button and no token.
import { SETUP_URLS } from '../constants';
import type { GroceryDevice } from '../composables/useGroceryDevices';
import type { SetupStepState } from '../rules/setup-step';

const { state, extensionHere, extensionReady, pairingFailed, justPaired, devices } = defineProps<{
  state: SetupStepState;
  extensionHere: boolean;
  extensionReady: boolean;
  pairingFailed: boolean;
  justPaired: boolean;
  devices: GroceryDevice[];
}>();

const emit = defineEmits<{
  retry: [];
  unpair: [deviceId: string];
}>();
</script>

<template>
  <li
    class="rounded-xl border p-3 transition-colors"
    :class="state === 'active' ? 'border-primary/40 bg-primary/5' : 'border-default'"
  >
    <div class="flex items-start gap-3">
      <OrderStepBadge :step="1" :state="state" />
      <div class="min-w-0 flex-1">
        <p class="font-semibold">{{ $t('order.setup.install.title') }}</p>
        <p class="text-sm text-muted">{{ $t('order.setup.install.desc') }}</p>

        <!-- Not installed yet: the store links. -->
        <div v-if="!extensionHere && !extensionReady" class="mt-3 flex flex-col gap-2 sm:flex-row">
          <UButton
            :to="SETUP_URLS.chromeStore"
            target="_blank"
            rel="noopener noreferrer"
            icon="i-lucide-chrome"
            color="primary"
            class="justify-center font-semibold text-white"
          >
            {{ $t('order.install.chrome') }}
            <span class="sr-only">{{ $t('accessibility.newWindow') }}</span>
          </UButton>
          <UButton
            :to="SETUP_URLS.firefoxStore"
            target="_blank"
            rel="noopener noreferrer"
            icon="i-lucide-globe"
            color="neutral"
            variant="outline"
            class="justify-center font-semibold"
          >
            {{ $t('order.install.firefox') }}
            <span class="sr-only">{{ $t('accessibility.newWindow') }}</span>
          </UButton>
        </div>
        <p v-if="!extensionHere && !extensionReady" class="mt-2 text-xs text-muted">
          {{ $t('order.setup.install.hint') }}
        </p>

        <!-- Installed, configuring itself. No button, no token. -->
        <p
          v-if="extensionHere && !extensionReady"
          class="mt-2 flex items-center gap-2 text-sm text-muted"
        >
          <UIcon name="i-lucide-loader-circle" class="size-4 animate-spin" />
          {{ $t('order.setup.pairing') }}
          <button type="button" class="text-xs underline" @click="emit('retry')">
            {{ $t('order.setup.retry') }}
          </button>
        </p>
        <p v-if="pairingFailed" class="mt-2 text-sm text-error" role="alert">
          {{ $t('order.setup.pairFailed') }}
        </p>
        <p v-if="justPaired && extensionReady" class="mt-2 text-xs text-success">
          {{ $t('order.device.autoPaired') }}
        </p>

        <!-- Done: the paired browsers, with a way to drop a stray one. -->
        <ul v-if="extensionReady && devices.length > 0" class="mt-2 space-y-1">
          <li
            v-for="device in devices"
            :key="device.id"
            class="flex items-baseline justify-between gap-3 text-sm"
          >
            <span class="font-medium">{{ device.label }}</span>
            <button
              type="button"
              class="text-xs text-muted underline"
              @click="emit('unpair', device.id)"
            >
              {{ $t('order.device.unpair') }}
            </button>
          </li>
        </ul>
      </div>
    </div>
  </li>
</template>
