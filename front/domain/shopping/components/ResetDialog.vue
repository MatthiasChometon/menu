<script setup lang="ts">
// Asks before the whole basket is unticked.
const open = defineModel<boolean>({ required: true });
const emit = defineEmits<{ confirm: [] }>();
</script>

<template>
  <UModal v-model:open="open" :title="$t('shopping.resetTitle')">
    <template #body>
      <p class="text-muted">{{ $t('shopping.resetHint') }}</p>
    </template>
    <template #footer>
      <div class="flex justify-end gap-2">
        <UButton variant="ghost" color="neutral" @click="open = false">
          {{ $t('shopping.cancel') }}
        </UButton>
        <UButton color="error" class="text-white" @click="emit('confirm')">
          {{ $t('shopping.confirm') }}
        </UButton>
      </div>
    </template>
  </UModal>
</template>
