<script setup lang="ts">
const {
  day,
  index = 0,
  defaultOpen = false,
} = defineProps<{
  day: PlannedDay;
  index?: number;
  defaultOpen?: boolean;
}>();

// Collapsed by default. Seven days of five pickers is thirty-five dropdowns
// mounted at once: a wall on a phone, and heavy enough to make the screen lag
// on every choice.
const isOpen = ref(defaultOpen);

const { mealOrder } = useMenu();
const planner = usePlanner();
const { recipesFor, chosen, choose, clearDay, isLocked, toggleLock } = planner;
const { nameOf, round } = useFoodFormat();
const { t } = useNuxtApp().$i18n;
const { dayLabel, mealLabel } = useMenuLabels();
const { openMacro, fixes, askAbout, takeFix } = useDayFixes(planner, (): PlannedDay => day);

const itemsFor = (slot: MealSlot): SelectItem[] =>
  recipesFor(slot).map((recipe): SelectItem => ({ label: nameOf(recipe), value: recipe.id }));

const isEmpty = computed((): boolean => day.meals.length === 0);

const statusColor = computed((): 'primary' | 'error' | 'neutral' => {
  if (isEmpty.value) return 'neutral';
  return day.isValid ? 'primary' : 'error';
});

const statusLabel = computed((): string => {
  if (isEmpty.value) return t('planner.day.empty');
  if (day.isImpossible) return t('planner.day.impossible');
  return day.isValid ? t('planner.day.valid') : t('planner.day.off');
});
</script>

<template>
  <UCard class="rise" :style="{ animationDelay: `${Math.min(index, 6) * 50}ms` }">
    <div class="flex flex-wrap items-center gap-3">
      <button
        type="button"
        class="flex min-w-0 flex-1 cursor-pointer flex-wrap items-center gap-x-2 gap-y-1 text-left"
        :aria-expanded="isOpen"
        :aria-controls="`plan-${day.key}`"
        @click="isOpen = !isOpen"
      >
        <UIcon
          name="i-lucide-chevron-down"
          class="size-5 shrink-0 text-dimmed transition-transform duration-300"
          :class="isOpen && 'rotate-180'"
        />
        <span class="text-lg font-bold">{{ dayLabel(day.key) }}</span>
        <!-- Neither the verdict nor the figure breaks across lines: "dans les
             cibles" split over two rows on the longest day name, which made
             Sunday's card taller than the six above it for no reason a reader
             could see. If the row runs out of width, whole pieces move down. -->
        <UBadge :color="statusColor" variant="subtle" size="sm" class="whitespace-nowrap">
          {{ statusLabel }}
        </UBadge>
        <span v-if="!isEmpty" class="ml-auto whitespace-nowrap text-sm tabular-nums text-muted">
          {{ round(day.macros.kcal) }} {{ $t('menu.unit.kcal') }}
        </span>
      </button>
      <UButton
        v-if="!isEmpty"
        icon="i-lucide-eraser"
        variant="ghost"
        color="neutral"
        size="sm"
        :aria-label="$t('planner.clearDay')"
        @click="clearDay(day.key)"
      />
    </div>

    <!-- v-if, not v-show: an unmounted picker is one the browser never lays out,
         which is the whole point of collapsing them. -->
    <div v-if="isOpen" :id="`plan-${day.key}`" class="mt-4 grid gap-2">
      <div v-for="slot in mealOrder" :key="slot" class="flex items-center gap-3">
        <span class="w-28 shrink-0 text-sm text-muted">{{ mealLabel(slot) }}</span>
        <USelect
          :model-value="chosen(day.key, slot)"
          :items="itemsFor(slot)"
          value-key="value"
          size="sm"
          class="min-w-0 flex-1"
          :disabled="isLocked(day.key, slot)"
          :placeholder="$t('planner.choose')"
          :aria-label="mealLabel(slot)"
          @update:model-value="(value: string) => choose(day.key, slot, value)"
        />
        <!-- Pinning is only possible once a dish sits here, and it is the one
             control an automatic pass never touches — the reader's word on
             this slot outranks the solver's. -->
        <UButton
          v-if="chosen(day.key, slot) !== undefined"
          :icon="isLocked(day.key, slot) ? 'i-lucide-lock' : 'i-lucide-lock-open'"
          variant="ghost"
          :color="isLocked(day.key, slot) ? 'primary' : 'neutral'"
          size="sm"
          :aria-pressed="isLocked(day.key, slot)"
          :aria-label="isLocked(day.key, slot) ? $t('planner.lock.unpin') : $t('planner.lock.pin')"
          @click="toggleLock(day.key, slot)"
        />
        <UButton
          v-if="chosen(day.key, slot) !== undefined && !isLocked(day.key, slot)"
          icon="i-lucide-x"
          variant="ghost"
          color="neutral"
          size="sm"
          :aria-label="$t('planner.clearSlot')"
          @click="choose(day.key, slot, undefined)"
        />
      </div>
    </div>

    <PlannerDayMacroGaps
      v-if="!isEmpty && isOpen"
      :verdicts="day.verdicts"
      :open-macro="openMacro"
      @ask="askAbout"
    />

    <PlannerDayFixes
      v-if="openMacro !== undefined"
      :macro="openMacro"
      :fixes="fixes"
      @choose="takeFix"
    />

    <p v-if="day.isImpossible && isOpen" class="mt-3 text-sm text-error">
      {{ $t('planner.day.impossibleHint') }}
    </p>
  </UCard>
</template>
