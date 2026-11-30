<script setup lang="ts">
import { gainLabel } from '../rules/gap-label';

const { macro, fixes } = defineProps<{
  macro: keyof Macros;
  fixes: MacroSwap[];
}>();

defineEmits<{ choose: [fix: MacroSwap] }>();

const { nameOf } = useFoodFormat();
const { mealLabel, macroLabel } = useMenuLabels();
</script>

<template>
  <!-- The answer to the macro that was clicked: which meal to change, what to
       put in its place, and how much of that macro it actually brings. Three
       options rather than one, because being handed a single verdict is what
       made the number feel like a wall. -->
  <div class="mt-3 rounded-xl border border-default bg-elevated/40 p-3">
    <p class="text-sm font-semibold">
      {{ $t('planner.fix.title') }}
      <span class="text-muted">{{ macroLabel(macro) }}</span>
    </p>

    <p v-if="fixes.length === 0" class="mt-2 text-sm text-muted">{{ $t('planner.fix.none') }}</p>

    <ul v-else class="mt-2 space-y-2">
      <li
        v-for="fix in fixes"
        :key="`${fix.swap.slot}-${fix.swap.to.id}`"
        class="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg bg-default px-3 py-2"
      >
        <UBadge color="neutral" variant="subtle" size="sm">
          {{ mealLabel(fix.swap.slot) }}
        </UBadge>
        <span class="min-w-0 flex-1 text-sm font-medium">{{ nameOf(fix.swap.to) }}</span>
        <UBadge color="primary" variant="subtle" size="sm" class="tabular-nums">
          {{ gainLabel(fix.gain) }} {{ $t('menu.unit.gram') }}
        </UBadge>
        <UBadge v-if="fix.becomesValid" color="primary" variant="soft" size="sm">
          {{ $t('planner.fix.fixes') }}
        </UBadge>
        <UButton size="xs" variant="soft" @click="$emit('choose', fix)">
          {{ $t('planner.fix.choose') }}
        </UButton>
      </li>
    </ul>
  </div>
</template>
