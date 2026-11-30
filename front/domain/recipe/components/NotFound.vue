<template>
  <div class="flex flex-col items-center gap-3 py-20 text-center">
    <UIcon name="i-lucide-search-x" class="size-12 text-dimmed" />
    <h1 class="text-xl font-bold">{{ $t('recipe.notFound.title') }}</h1>
    <p class="max-w-sm text-muted">{{ $t('recipe.notFound.hint') }}</p>
  </div>
</template>
