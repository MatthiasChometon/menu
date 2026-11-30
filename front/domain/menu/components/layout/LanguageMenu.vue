<script setup lang="ts">
const { languageItems, currentLocale } = useHeaderMenus();
</script>

<template>
  <span class="relative inline-block w-24 sm:w-28">
    <select
      v-model="currentLocale"
      :aria-label="$t('accessibility.selectLanguage')"
      class="h-8 w-full cursor-pointer appearance-none rounded-md bg-default py-1 pl-2.5 pr-7 text-sm text-highlighted ring ring-inset ring-accented focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <option v-for="item in languageItems" :key="item.value" :value="item.value">
        {{ item.label }}
      </option>
    </select>
    <UIcon
      name="i-lucide-chevron-down"
      class="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-dimmed"
      aria-hidden="true"
    />
  </span>
</template>
