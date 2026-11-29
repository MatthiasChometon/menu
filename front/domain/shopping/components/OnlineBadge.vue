<script setup lang="ts">
const online = useOnline();

// The prerendered page cannot know the connection, so it says "online" and the
// badge only turns to the real state once mounted. Left out until then, it
// arrived after the first paint and wrapped onto a line of its own, pushing the
// whole list down.
const isMounted = ref(false);
onMounted((): void => {
  isMounted.value = true;
});
const isOnline = computed((): boolean => !isMounted.value || online.value);
</script>

<template>
  <p
    role="status"
    class="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors"
    :class="
      isOnline ? 'border-default text-dimmed' : 'border-warning/40 bg-warning/10 text-warning'
    "
  >
    <UIcon
      :name="isOnline ? 'i-lucide-wifi' : 'i-lucide-wifi-off'"
      class="size-3.5 shrink-0"
      aria-hidden="true"
    />
    {{ isOnline ? $t('shopping.online.online') : $t('shopping.online.offline') }}
  </p>
</template>
