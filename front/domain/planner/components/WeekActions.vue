<script setup lang="ts">
const { hasWeek, isValid, isImproving, canSpread, justSaved, isSaving, canSave } = defineProps<{
  hasWeek: boolean;
  isValid: boolean;
  isImproving: boolean;
  canSpread: boolean;
  justSaved: boolean;
  isSaving: boolean;
  canSave: boolean;
}>();

defineEmits<{ improve: []; spread: []; save: [] }>();
</script>

<template>
  <div class="ml-auto flex flex-wrap items-center gap-2">
    <!-- One tap mends every day at once. Off-target days each take their
         best swap; a week already on target has nothing to do, so it is
         greyed rather than left to be pressed for no effect. It solves a
         whole week's swaps, so it spins while it works rather than
         freezing the page. -->
    <UButton
      v-if="hasWeek"
      icon="i-lucide-wand-sparkles"
      variant="soft"
      color="primary"
      size="sm"
      class="font-semibold"
      :loading="isImproving"
      :disabled="isValid || isImproving"
      @click="$emit('improve')"
    >
      {{ $t('planner.improveWeek') }}
    </UButton>
    <UButton
      icon="i-lucide-refresh-cw"
      variant="ghost"
      color="neutral"
      size="sm"
      :disabled="!canSpread"
      @click="$emit('spread')"
    >
      {{ $t('planner.spreadAgain') }}
    </UButton>
    <!-- Save lives here, next to the week it saves and the badge that
         says it is on target, rather than only in the bottom bar. -->
    <UButton
      v-if="hasWeek"
      :icon="justSaved ? 'i-lucide-check' : 'i-lucide-cloud-upload'"
      :color="justSaved ? 'success' : 'primary'"
      size="sm"
      class="font-semibold text-white"
      :loading="isSaving"
      :disabled="!canSave && !justSaved"
      @click="$emit('save')"
    >
      <span :key="String(justSaved)" class="pop">
        {{ justSaved ? $t('planner.saving.justDone') : $t('planner.save') }}
      </span>
    </UButton>
  </div>
</template>
