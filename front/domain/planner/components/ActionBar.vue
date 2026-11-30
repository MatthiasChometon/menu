<script setup lang="ts">
const { step, isLastStep, canLeaveStep, missing } = defineProps<{
  step: number;
  isLastStep: boolean;
  canLeaveStep: boolean;
  missing: number;
}>();

defineEmits<{ back: []; next: [] }>();
</script>

<template>
  <!-- The way forward stays under the thumb, whatever the length of the list.
       Sat above the tab bar on a phone, not on top of it: at bottom-0 the
       nav covered all but ten pixels of the button, so a thumb aiming at
       "Suivant" opened "Mon profil" instead. The offset is the nav's own
       height plus whatever the phone reserves at the bottom of the screen;
       the tab bar shows below lg — on a tablet too — so the bar clears it up
       to there and only goes back to the floor once the nav is gone. A test
       holds the two apart, so neither can drift into the other. -->
  <div
    class="fixed inset-x-0 bottom-[calc(4.125rem+env(safe-area-inset-bottom))] z-30 border-t border-default bg-default/95 px-4 pb-4 pt-3 backdrop-blur-lg lg:bottom-0 lg:pb-[max(1rem,env(safe-area-inset-bottom))]"
  >
    <div class="mx-auto flex max-w-3xl items-center gap-3">
      <UButton
        v-if="step > 0"
        icon="i-lucide-arrow-left"
        variant="ghost"
        color="neutral"
        @click="$emit('back')"
      >
        {{ $t('planner.back') }}
      </UButton>
      <UButton
        v-if="!isLastStep"
        trailing-icon="i-lucide-arrow-right"
        size="lg"
        class="ml-auto font-semibold text-white"
        :disabled="!canLeaveStep"
        @click="$emit('next')"
      >
        {{ $t('planner.next') }}
      </UButton>
    </div>
    <!-- Why the button is grey, in the one place the eye is already looking. -->
    <p v-if="missing > 0" class="mx-auto mt-2 max-w-3xl text-xs text-muted">
      {{ $t('planner.stillNeeded') }} {{ missing }}
    </p>
  </div>
</template>
