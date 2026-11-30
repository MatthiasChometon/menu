<script setup lang="ts">
// One step of a recipe: the text with its ingredients highlighted and the
// amounts they stand for, a tick, and the timer a duration in the step offers.
const { step, index, isDone, isArmed, amountOf } = defineProps<{
  step: string;
  index: number;
  isDone: boolean;
  isArmed: boolean;
  amountOf: (foodId: string) => string | undefined;
}>();
const emit = defineEmits<{ toggle: []; arm: [] }>();

const { segmentsOf } = useRecipeSteps();
const { minutesOf } = useStepDuration();
const { seasoningOf } = useSeasonings();

// Seasonings share the ingredients' markup but never a weight, so they get their
// own quieter treatment: highlighted enough to be spotted while shopping the
// cupboard, never loud enough to be mistaken for something to weigh out.
const isSeasoning = (id: string): boolean => seasoningOf(id) !== undefined;
</script>

<template>
  <li class="space-y-1.5">
    <button
      type="button"
      role="checkbox"
      class="group flex w-full cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors"
      :class="
        isDone
          ? 'border-primary/40 bg-primary/5'
          : 'border-default hover:border-primary/50 hover:bg-elevated/50'
      "
      :aria-checked="isDone"
      @click="emit('toggle')"
    >
      <span
        class="flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors"
        :class="isDone ? 'bg-primary/15 text-primary' : 'bg-elevated text-muted'"
        aria-hidden="true"
      >
        {{ index + 1 }}
      </span>

      <span class="min-w-0 flex-1 text-pretty leading-relaxed" :class="isDone && 'text-dimmed'">
        <template v-for="(segment, part) in segmentsOf(step)" :key="part">
          <!-- The ingredient and its weight read as one block, so the eye
               never has to travel back up to the ingredient list. The negative
               margin cancels the padding: the highlight still bleeds around the
               words, but the comma that follows keeps hugging them. -->
          <span
            v-if="segment.foodId !== undefined"
            class="-mx-1 inline rounded-md px-1 py-0.5 decoration-clone transition-colors"
            :class="[
              isSeasoning(segment.foodId) ? 'font-medium' : 'font-semibold',
              isDone
                ? 'bg-elevated text-dimmed'
                : isSeasoning(segment.foodId)
                  ? 'bg-elevated text-toned'
                  : 'bg-primary/10 text-highlighted',
            ]"
          >
            {{ segment.text
            }}<span
              v-if="amountOf(segment.foodId) !== undefined"
              class="ms-1 whitespace-nowrap text-sm font-bold tabular-nums"
              :class="isDone ? 'text-dimmed' : 'text-primary'"
              >{{ amountOf(segment.foodId) }}</span
            >
          </span>
          <template v-else>{{ segment.text }}</template>
        </template>
      </span>

      <span
        class="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors"
        :class="
          isDone
            ? 'border-primary bg-primary text-white'
            : 'border-muted group-hover:border-primary'
        "
        aria-hidden="true"
      >
        <UIcon v-if="isDone" name="i-lucide-check" class="size-3.5" />
      </span>
    </button>

    <!-- Sits outside the step's own button: nested interactive elements are
         invalid HTML, and arming a timer is a different action from ticking
         the step off. -->
    <div v-if="minutesOf(step) !== undefined" class="ps-10">
      <UButton
        size="xs"
        variant="soft"
        :color="isArmed ? 'neutral' : 'primary'"
        :icon="isArmed ? 'i-lucide-circle-check' : 'i-lucide-timer'"
        :disabled="isArmed"
        @click="emit('arm')"
      >
        <template v-if="isArmed">{{ $t('recipe.timer.armed') }}</template>
        <template v-else>
          {{ $t('recipe.timer.arm') }} · {{ minutesOf(step) }} {{ $t('recipe.minutes') }}
        </template>
      </UButton>
    </div>
  </li>
</template>
