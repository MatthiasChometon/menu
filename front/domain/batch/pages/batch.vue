<script setup lang="ts">
const { selectedWeek, selectedMenu: currentMenu, isLoading, hasFailed, retry } = useSelectedWeek();
const { planOf } = useBatchPlan();
const { t } = useNuxtApp().$i18n;
const localePath = useLocalePath();

const { groupsOf } = useBatchContainers();
const { itemsOf } = useEquipmentList();

const plan = computed((): BatchPlan | undefined =>
  currentMenu.value === undefined ? undefined : planOf(currentMenu.value),
);

const { toCook, cooked, setAside, minutesLeft, hasProgress, setStatus, reset } = useBatchProgress(
  selectedWeek,
  currentMenu,
  plan,
);

const containerGroups = computed((): ContainerGroup[] =>
  currentMenu.value === undefined || plan.value === undefined
    ? []
    : groupsOf(currentMenu.value, plan.value.tasks),
);

const totalContainers = computed((): number =>
  containerGroups.value.reduce((total, group): number => total + group.labels.length, 0),
);

const equipmentItems = computed((): EquipmentItem[] =>
  itemsOf(plan.value?.tasks.length ?? 0, totalContainers.value),
);

useSeoMeta({ title: (): string => t('batch.title') });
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
      {{ $t('menu.nav.week') }}
    </UButton>

    <!-- Hold the space with a skeleton while a signed-in week loads, rather than
         flash "nothing to prepare" before the plan arrives. -->
    <div v-if="isLoading" class="space-y-4 py-8" aria-hidden="true">
      <USkeleton class="h-24 rounded-2xl" />
      <USkeleton class="h-40 rounded-2xl" />
      <USkeleton class="h-40 rounded-2xl" />
    </div>
    <span v-if="isLoading" class="sr-only">{{ $t('accessibility.loading') }}</span>

    <MenuWeekLoadFailed v-else-if="hasFailed" @retry="retry" />

    <div
      v-else-if="plan === undefined || plan.tasks.length === 0"
      class="flex flex-col items-center gap-3 py-20 text-center"
    >
      <UIcon name="i-lucide-chef-hat" class="size-12 text-dimmed" />
      <h1 class="text-xl font-bold">{{ $t('batch.empty.title') }}</h1>
      <p class="max-w-sm text-muted">{{ $t('batch.empty.hint') }}</p>
    </div>

    <template v-else>
      <BatchHeader :minutes-left="minutesLeft" :has-progress="hasProgress" @reset="reset" />

      <div class="mt-8">
        <BatchEquipment :items="equipmentItems" />
      </div>

      <div class="mt-10">
        <BatchTimeline :plan="plan" />
      </div>

      <div class="mt-10">
        <BatchTimerBoard />
      </div>

      <BatchToCook
        :tasks="toCook"
        @done="setStatus($event, 'done')"
        @skip="setStatus($event, 'skipped')"
      />

      <BatchDishSection
        v-if="cooked.length > 0"
        :title="$t('cooking.fridge')"
        :hint="$t('cooking.fridgeHint')"
        :progresses="cooked"
        @undo="setStatus($event, 'todo')"
      />

      <BatchDishSection
        v-if="setAside.length > 0"
        :title="$t('cooking.setAside')"
        :hint="$t('cooking.setAsideHint')"
        :progresses="setAside"
        @undo="setStatus($event, 'todo')"
      />

      <BatchFresh v-if="plan.freshTasks.length > 0" :tasks="plan.freshTasks" />

      <div class="mt-10">
        <BatchContainers :groups="containerGroups" />
      </div>

      <BatchTips />
    </template>
  </div>
</template>
