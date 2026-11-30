<script setup lang="ts">
const { kcal, protein, isPersonalised } = defineProps<{
  kcal: number;
  protein: number;
  isPersonalised: boolean;
}>();

const { round } = useFoodFormat();
const { macroShortLabel } = useMenuLabels();
</script>

<template>
  <UAlert
    color="neutral"
    variant="subtle"
    icon="i-lucide-scale"
    :title="`${$t('planner.targets')} ${round(kcal)} ${$t('menu.unit.kcal')} · ${round(protein)} ${$t('menu.unit.gram')} ${macroShortLabel('protein')}`"
    :description="isPersonalised ? $t('planner.targetsMine') : $t('planner.targetsDefault')"
  />
</template>
