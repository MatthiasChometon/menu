<script setup lang="ts">
// The frame both administrator screens (reports, suggestions) share: a title, the
// states a list that depends on the session can be in, and the list itself in
// the slot, one `<li>` per entry.
const {
  title,
  lead,
  hasFailed,
  isAdmin,
  isEmpty,
  hasActionFailed,
  loadFailed,
  retryLabel,
  forbidden,
  empty,
  actionFailed,
} = defineProps<{
  title: string;
  lead: string;
  hasFailed: boolean;
  isAdmin: boolean;
  isEmpty: boolean;
  hasActionFailed: boolean;
  loadFailed: string;
  retryLabel: string;
  forbidden: string;
  empty: string;
  actionFailed: string;
}>();

const emit = defineEmits<{ retry: [] }>();
</script>

<template>
  <UContainer class="py-6">
    <h1 class="font-serif text-4xl">{{ title }}</h1>
    <p class="mt-1 text-muted">{{ lead }}</p>

    <ClientOnly>
      <!-- The list depends on the session, which exists only in the browser.
           Without this the page shows its title over nothing, then everything
           lands at once. -->
      <template #fallback>
        <div class="mt-6 space-y-3">
          <USkeleton v-for="row in 3" :key="row" class="h-24 rounded-xl" />
          <span class="sr-only">{{ $t('accessibility.loading') }}</span>
        </div>
      </template>

      <div v-if="hasFailed" role="alert" class="mt-8 flex flex-wrap items-center gap-3">
        <p class="text-error">{{ loadFailed }}</p>
        <UButton size="xs" variant="soft" icon="i-lucide-refresh-cw" @click="emit('retry')">
          {{ retryLabel }}
        </UButton>
      </div>
      <p v-else-if="!isAdmin" class="mt-8 text-muted">{{ forbidden }}</p>
      <p v-else-if="isEmpty" class="mt-8 text-muted">
        {{ empty }}
      </p>

      <template v-else>
        <p v-if="hasActionFailed" role="alert" class="mt-6 text-sm text-error">
          {{ actionFailed }}
        </p>
        <ul class="mt-6 space-y-3">
          <slot />
        </ul>
      </template>
    </ClientOnly>
  </UContainer>
</template>
