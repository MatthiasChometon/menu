<script setup lang="ts">
const {
  day,
  targets,
  date,
  index = 0,
  defaultOpen = false,
  isToday = false,
  otherDayKeys = [],
  weekDays = [],
} = defineProps<{
  day: FlexedDay;
  targets: Macros;
  date?: Date;
  index?: number;
  defaultOpen?: boolean;
  isToday?: boolean;
  otherDayKeys?: DayKey[];
  /** The whole week, in order, so a meal can offer every later slot its
   *  leftovers could cover — not just the day right after it. */
  weekDays?: FlexedDay[];
}>();

const { dayLabel } = useMenuLabels();
const { leftoverTargetsFor, isOff, flexItems, dateLabel, isPast, isOpen, hasBeenOpened } =
  useDayCard({
    day: (): FlexedDay => day,
    date: (): Date | undefined => date,
    isToday: (): boolean => isToday,
    otherDayKeys: (): DayKey[] => otherDayKeys,
    weekDays: (): FlexedDay[] => weekDays,
    defaultOpen: (): boolean => defaultOpen,
  });
</script>

<template>
  <UCard
    class="rise overflow-hidden transition-opacity"
    :data-today="isToday ? '' : undefined"
    :data-past="isPast ? '' : undefined"
    :class="[isToday && 'ring-2 ring-primary/40', isPast && 'opacity-55']"
    :style="{ animationDelay: `${Math.min(index, 6) * 60}ms` }"
    :ui="{ body: 'p-0 sm:p-0', header: 'p-0 sm:p-0' }"
  >
    <template #header>
      <div class="flex w-full items-center gap-1 px-2 py-2 sm:px-4 sm:py-3.5">
        <button
          type="button"
          class="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-2 py-1.5 text-left transition-colors hover:bg-elevated/50 sm:px-2"
          :aria-expanded="isOpen"
          :aria-controls="`day-${day.key}`"
          @click="isOpen = !isOpen"
        >
          <span
            class="flex min-w-0 flex-col leading-tight sm:flex-row sm:items-baseline sm:gap-2.5"
          >
            <span class="font-serif text-2xl">{{ dayLabel(day.key) }}</span>
            <span v-if="dateLabel !== undefined" class="text-sm text-muted tabular-nums">
              {{ dateLabel }}
            </span>
          </span>
          <UBadge v-if="isToday" color="primary" variant="subtle" size="sm">
            {{ $t('menu.today') }}
          </UBadge>
          <UBadge v-if="isOff" color="warning" variant="subtle" size="sm">
            {{ $t('menu.flex.dayOff.badge') }}
          </UBadge>
          <span class="ml-auto text-sm tabular-nums text-muted">
            {{ Math.round(day.macros.kcal) }} {{ $t('menu.unit.kcal') }}
          </span>
          <UIcon
            name="i-lucide-chevron-down"
            class="size-5 text-dimmed transition-transform duration-300"
            :class="isOpen && 'rotate-180'"
          />
        </button>

        <UiActionsMenu :items="flexItems" :label="$t('menu.flex.dayActions')" />
      </div>
    </template>

    <div v-show="isOpen" :id="`day-${day.key}`" class="space-y-1 p-2">
      <template v-if="hasBeenOpened">
        <MenuMealRow
          v-for="meal in day.meals"
          :key="meal.slot"
          :meal="meal"
          :day-key="day.key"
          :leftover-targets="leftoverTargetsFor(meal.slot)"
        />

        <div class="mt-2 rounded-2xl bg-elevated/50 p-4">
          <p class="mb-3 text-sm font-semibold">{{ $t('menu.dayTotal') }}</p>
          <MenuMacroBar :macros="day.macros" :targets="targets" compact />
        </div>
      </template>
    </div>
  </UCard>
</template>
