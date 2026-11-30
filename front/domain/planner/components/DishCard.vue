<script setup lang="ts">
const { dish, isChosen, isLocked, mark } = defineProps<{
  dish: Recipe;
  isChosen: boolean;
  isLocked: boolean;
  // What the dish brings when it is the advice on what to take next; nothing
  // when it is not marked.
  mark: string | undefined;
}>();

defineEmits<{ toggle: []; preview: [] }>();

const { nameOf } = useFoodFormat();
const { imageOf } = useRecipes();
</script>

<template>
  <div
    class="group relative overflow-hidden rounded-2xl border-2 transition-all"
    :class="[
      isChosen
        ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
        : 'border-default hover:border-primary/40',
      isLocked && 'opacity-40',
    ]"
  >
    <button
      type="button"
      role="checkbox"
      :aria-checked="isChosen"
      class="block w-full text-left"
      :class="isLocked ? 'cursor-not-allowed' : 'cursor-pointer'"
      :disabled="isLocked"
      @click="$emit('toggle')"
    >
      <div class="relative aspect-[4/3] overflow-hidden">
        <UiThumb
          :src="imageOf(dish)"
          :alt="nameOf(dish)"
          icon="i-lucide-cooking-pot"
          class="transform-gpu transition-transform duration-500 will-change-transform group-hover:scale-105"
        />
        <!-- A tinted veil over the whole photograph rather than a badge in a
             corner: a green tick on a green dish disappears, but a card that
             has visibly changed state cannot be missed. -->
        <span v-if="isChosen" class="absolute inset-0 bg-primary/35" aria-hidden="true" />
      </div>

      <!-- Opposite corner to the tick, and gone the moment the dish is
           chosen: it is advice on what to take next, not a label. -->
      <span
        v-if="mark !== undefined && !isLocked"
        class="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-[0.65rem] font-bold text-primary shadow-md ring-1 ring-primary/30"
      >
        <UIcon name="i-lucide-sparkles" class="size-3" />
        {{ mark }}
      </span>

      <!-- White disc, coloured tick: its legibility owes nothing to whatever
           is underneath it. -->
      <span
        v-if="isChosen"
        class="absolute left-2 top-2 flex size-8 items-center justify-center rounded-full bg-white text-primary shadow-lg ring-2 ring-primary"
        aria-hidden="true"
      >
        <UIcon name="i-lucide-check" class="size-5" />
      </span>

      <div class="p-2.5 pr-10">
        <p
          class="text-pretty text-sm leading-tight"
          :class="isChosen ? 'font-bold text-primary' : 'font-semibold'"
        >
          {{ nameOf(dish) }}
        </p>
        <p class="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-muted">
          <span class="tabular-nums">{{ dish.prepMinutes }} {{ $t('recipe.minutes') }}</span>
          <span v-if="dish.batch" class="text-primary">{{ $t('planner.batchShort') }}</span>
        </p>
      </div>
    </button>

    <!-- Its own control, outside the selecting button: a name and a thumbnail
         are not enough to know whether a dish appeals. -->
    <UButton
      icon="i-lucide-eye"
      variant="ghost"
      color="neutral"
      size="sm"
      class="absolute bottom-1.5 right-1.5"
      :aria-label="`${$t('planner.detail.see')} ${nameOf(dish)}`"
      @click="$emit('preview')"
    />
  </div>
</template>
