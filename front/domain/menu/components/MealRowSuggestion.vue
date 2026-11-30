<script setup lang="ts">
const { suggested } = defineProps<{
  suggested: LeftoverSuggestion;
}>();

const emit = defineEmits<{
  accept: [];
  decline: [];
}>();

const { nameOf } = useFoodFormat();
</script>

<template>
  <div class="mx-2 flex flex-wrap items-center gap-2 rounded-xl bg-primary/10 px-3 py-2 text-xs">
    <UIcon name="i-lucide-utensils" class="size-4 shrink-0 text-primary" />
    <span class="flex-1 text-muted">
      {{ $t('menu.flex.leftover.suggestion') }}
      <span class="font-medium text-default">{{ nameOf(suggested.recipe) }}</span>
    </span>
    <UiPlainButton size="xs" color="primary" variant="soft" @click="emit('accept')">
      {{ $t('menu.flex.leftover.accept') }}
    </UiPlainButton>
    <UiPlainButton size="xs" color="neutral" variant="ghost" @click="emit('decline')">
      {{ $t('menu.flex.leftover.decline') }}
    </UiPlainButton>
  </div>
</template>
