<script setup lang="ts">
// The one screen that turns "auto basket" on. Two steps, and only one of them
// asks anything of the reader: install the extension, and sign in to Carrefour.
const {
  devices,
  extensionHere,
  justPaired,
  devicesFailed,
  pairingFailed,
  extensionReady,
  carrefourReady,
  carrefourCheckedAt,
  ready,
  stateOf,
  unpair,
  retry,
  loadDevicesOrSay,
  openCarrefour,
  confirmCarrefour,
} = useOrderSetup();
</script>

<template>
  <section class="rounded-2xl border border-default p-4 sm:p-5">
    <h2 class="text-lg font-bold">{{ $t('order.setup.title') }}</h2>
    <p class="mt-1 text-sm text-muted">{{ $t('order.setup.intro') }}</p>

    <OrderLoadFailed
      v-if="devicesFailed"
      :message="$t('order.loadFailed.devices')"
      @retry="loadDevicesOrSay"
    />

    <ol class="mt-4 space-y-3">
      <OrderSetupInstall
        :state="stateOf(1, extensionReady)"
        :extension-here="extensionHere"
        :extension-ready="extensionReady"
        :pairing-failed="pairingFailed"
        :just-paired="justPaired"
        :devices="devices"
        @retry="retry"
        @unpair="unpair"
      />
      <OrderSetupCarrefour
        :state="stateOf(2, carrefourReady)"
        :ready="carrefourReady"
        :checked-at="carrefourCheckedAt"
        @open="openCarrefour"
        @confirm="confirmCarrefour"
      />
    </ol>

    <!-- All done: point at the recurring action, and get out of the way. -->
    <div
      v-if="ready"
      class="mt-4 flex items-start gap-2 rounded-xl border border-success/30 bg-success/5 p-3"
    >
      <UIcon name="i-lucide-party-popper" class="mt-0.5 size-5 shrink-0 text-success" />
      <p class="text-sm font-semibold">{{ $t('order.setup.ready') }}</p>
    </div>
  </section>
</template>
