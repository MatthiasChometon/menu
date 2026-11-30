<script setup lang="ts">
const { filledCount, dayCount, isValid, budgetStatus } = defineProps<{
  filledCount: number;
  dayCount: number;
  isValid: boolean;
  budgetStatus: BudgetStatus;
}>();

const { round } = useFoodFormat();
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <h2 class="font-serif text-3xl tracking-tight">{{ $t('planner.week') }}</h2>
    <UBadge :color="isValid ? 'primary' : 'neutral'" variant="subtle">
      {{ filledCount }} / {{ dayCount }} {{ $t('planner.daysPlanned') }}
    </UBadge>
    <!-- The same figure as the pickers showed while choosing, now read
         off the plan that actually got spread onto the days. -->
    <UBadge
      v-if="budgetStatus.budget !== undefined"
      :color="budgetStatus.isOverBudget ? 'warning' : 'neutral'"
      variant="subtle"
    >
      {{ round(budgetStatus.cost) }} € / {{ round(budgetStatus.budget) }} €
      <span v-if="budgetStatus.isOverBudget">— {{ $t('planner.budget.over') }}</span>
    </UBadge>
    <slot />
  </div>
</template>
