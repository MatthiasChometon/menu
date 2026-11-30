<script setup lang="ts">
import { gapLabel } from '../rules/gap-label';

const { verdicts, openMacro } = defineProps<{
  verdicts: MacroVerdict[];
  openMacro: keyof Macros | undefined;
}>();

defineEmits<{ ask: [verdict: MacroVerdict] }>();

const { round } = useFoodFormat();
const { macroShortLabel } = useMenuLabels();

// Only the three that are steered say anything useful while composing; fibre and
// calories follow, and are shown in the day summary line.
const steered = computed((): MacroVerdict[] =>
  verdicts.filter((verdict): boolean => verdict.macro !== 'kcal'),
);
</script>

<template>
  <!-- The gap, not just a red light: knowing the day is 18 % short on protein
       is what tells you which dish to swap. -->
  <div class="mt-4 flex flex-wrap gap-2 border-t border-default pt-3">
    <component
      :is="verdict.isWithinTolerance ? 'span' : 'button'"
      v-for="verdict in steered"
      :key="verdict.macro"
      :type="verdict.isWithinTolerance ? undefined : 'button'"
      class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs transition-colors"
      :class="
        verdict.isWithinTolerance
          ? 'bg-primary/10 text-primary'
          : 'bg-error/10 text-error font-semibold cursor-pointer hover:bg-error/20'
      "
      :aria-expanded="verdict.isWithinTolerance ? undefined : openMacro === verdict.macro"
      @click="verdict.isWithinTolerance ? undefined : $emit('ask', verdict)"
    >
      <span>{{ macroShortLabel(verdict.macro) }}</span>
      <span class="tabular-nums">{{ round(verdict.actual) }}</span>
      <span class="opacity-70 tabular-nums">{{ gapLabel(verdict.gapPercent) }}</span>
      <UIcon
        v-if="!verdict.isWithinTolerance"
        name="i-lucide-circle-help"
        class="size-3.5 shrink-0"
      />
    </component>
  </div>
</template>
