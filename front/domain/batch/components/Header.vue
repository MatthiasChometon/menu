<script setup lang="ts">
const { minutesLeft, hasProgress } = defineProps<{ minutesLeft: number; hasProgress: boolean }>();

defineEmits<{ reset: [] }>();

const localePath = useLocalePath();
</script>

<template>
  <header class="rise">
    <h1 class="font-serif text-4xl tracking-tight">{{ $t('batch.title') }}</h1>
    <p class="mt-1 text-muted">{{ $t('batch.lead') }}</p>
    <MenuWeekPicker class="mt-3" />
    <div class="mt-3 flex flex-wrap items-center gap-2">
      <p class="inline-flex items-center gap-2 rounded-full bg-elevated px-3 py-1.5 text-sm">
        <UIcon name="i-lucide-timer" class="size-4 text-primary" />
        <span class="text-muted">{{ $t('cooking.timeLeft') }}</span>
        <span class="font-bold tabular-nums"> {{ minutesLeft }} {{ $t('batch.minutes') }} </span>
      </p>
      <UButton
        v-if="hasProgress"
        icon="i-lucide-rotate-ccw"
        variant="ghost"
        color="neutral"
        size="sm"
        @click="$emit('reset')"
      >
        {{ $t('cooking.resetWeek') }}
      </UButton>
      <UButton
        :to="localePath('/mode-cuisine')"
        icon="i-lucide-fullscreen"
        variant="subtle"
        color="primary"
        size="sm"
      >
        {{ $t('batch.kitchenMode.open') }}
      </UButton>
    </div>
  </header>
</template>
