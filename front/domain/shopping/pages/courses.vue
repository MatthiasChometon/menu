<script setup lang="ts">
const { t } = useNuxtApp().$i18n;
const localePath = useLocalePath();
const { user } = useAuth();
const {
  selectedWeek,
  currentMenu,
  isLoading,
  hasFailed,
  retry,
  isMounted,
  eaters,
  isLoadingEaters,
  isUnscaled,
  activeGroups,
  activeSeasonings,
  pantryEntries,
  togglePantry,
  toggle,
  totalLines,
  visiblePickedIds,
  visiblePickedCount,
  isComplete,
  isListReady,
  isListShown,
  isSectionShown,
  remainingTotal,
  estimatedTotal,
  isSharing,
  shareCurrentList,
  isResetOpen,
  confirmReset,
} = useShoppingPage();

useSeoMeta({ title: (): string => t('shopping.title') });
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 py-6">
    <UButton
      :to="localePath('/')"
      icon="i-lucide-arrow-left"
      variant="ghost"
      color="neutral"
      class="mb-4"
    >
      {{ $t('shopping.backToWeek') }}
    </UButton>

    <!-- While a signed-in week is loading, hold the space with a skeleton rather
         than flash the empty state before the list arrives. Both skeletons are at least a
         screen tall: shorter, the footer (below the fold on the prerendered list) comes into
         view while they stand and is pushed out again by the list, a layout shift of its own. -->
    <div v-if="isLoading" class="min-h-svh space-y-4 py-8" aria-hidden="true">
      <USkeleton class="h-24 rounded-2xl" />
      <USkeleton class="h-40 rounded-2xl" />
      <USkeleton class="h-40 rounded-2xl" />
    </div>
    <span v-if="isLoading" class="sr-only">{{ $t('accessibility.loading') }}</span>

    <MenuWeekLoadFailed v-else-if="hasFailed" @retry="retry" />

    <ShoppingEmptyState v-else-if="currentMenu === undefined" />

    <template v-else>
      <header class="rise">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 class="font-serif text-4xl tracking-tight">{{ $t('shopping.title') }}</h1>
            <p class="mt-1 text-muted">{{ $t('shopping.lead') }}</p>
          </div>
          <ShoppingOnlineBadge />
        </div>
        <!-- The basket is per week: without saying which, a list built for next
             week reads as a mistake in this one. -->
        <MenuWeekPicker class="mt-3" />
      </header>

      <ShoppingSummaryBar
        :picked-count="visiblePickedCount"
        :total-lines="totalLines"
        :remaining-total="remainingTotal"
        :is-sharing="isSharing"
        @share="shareCurrentList"
        @reset="isResetOpen = true"
      />

      <!-- What the week really cost, against what the menu estimated. Signed-in
           only and client-side, since the amount lives in this browser. -->
      <ShoppingSpendCard
        v-if="user !== undefined && currentMenu !== undefined && isMounted"
        :selected-week="selectedWeek"
        :estimated-total="estimatedTotal"
      />

      <UAlert
        v-if="isComplete"
        class="rise mt-4"
        color="primary"
        variant="subtle"
        icon="i-lucide-party-popper"
        :title="$t('shopping.done')"
        :description="$t('shopping.doneHint')"
      />

      <ShoppingHouseholdNote
        :is-pending="!isMounted || isLoadingEaters"
        :is-unscaled="isUnscaled"
        :eater-count="eaters.length"
      />

      <!-- Also before mount: the prerendered HTML knows nothing of the
           household, so it lists the menu's own grammes. Rendering them and
           then swapping them for a skeleton made the whole list appear,
           vanish and come back — and the numbers in between were for one
           person in a house of three. -->
      <div v-if="!isListShown" class="mt-6 min-h-svh space-y-4">
        <USkeleton v-for="row in 4" :key="row" class="h-24 rounded-xl" />
        <span class="sr-only">{{ $t('accessibility.loading') }}</span>
      </div>

      <div v-if="isListReady" :class="['mt-6 space-y-7', { hidden: !isListShown }]">
        <template v-for="(group, index) in activeGroups" :key="group.aisle">
          <ShoppingAisle
            v-if="isSectionShown(index)"
            :group="group"
            :picked-ids="visiblePickedIds"
            :index="index"
            @toggle="toggle"
            @pantry="togglePantry"
          />
        </template>
        <ShoppingSeasoningAisle
          v-if="activeSeasonings.length > 0 && isSectionShown(activeGroups.length)"
          :seasonings="activeSeasonings"
          :picked-ids="visiblePickedIds"
          :index="activeGroups.length"
          @toggle="toggle"
          @pantry="togglePantry"
        />
        <ShoppingPantrySection
          v-if="isSectionShown(activeGroups.length + 1)"
          :entries="pantryEntries"
          @remove="togglePantry"
        />
      </div>

      <ShoppingResetDialog v-model="isResetOpen" @confirm="confirmReset" />
    </template>
  </div>
</template>
