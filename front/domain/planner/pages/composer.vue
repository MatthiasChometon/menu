<script setup lang="ts">
const {
  planner,
  saveAndView,
  justSaved,
  savedLabel,
  saveState,
  hasAnyChoice,
  filledDays,
  hasWeek,
  canLeaveStep,
  missing,
  onNext,
} = usePlannerPage();
const { days, targets, step, currentGroups, isLastStep, goBack, completeSelection, budgetStatus } =
  planner;
const { canSpread, spread, improveWeek, isImproving, isValid, isSaving, canSave } = planner;
const { loadFailed, loadFromAccount } = planner;
const { dayOrder } = useMenu();
const { week: plannerWeek, labelOf } = usePlannerWeek();
const { isPersonalised } = useMyQuantities();
const { isLoading: isLoadingProfile } = useProfile();
const { t } = useNuxtApp().$i18n;
const localePath = useLocalePath();
const isMounted = useMountedStaged();

useSeoMeta({ title: (): string => t('planner.pageTitle') });

// Tells the shell this page pins a bar to the bottom of the screen, so the
// footer underneath it gets out of the way. Dropped again on the way out.
useHead({ bodyAttrs: { class: 'has-action-bar' } });
</script>

<template>
  <!-- data-hydrated marks the point where the pickers actually respond: the
       markup is served before Vue attaches its listeners, and a tap landing in
       that window does nothing at all. -->
  <div class="mx-auto max-w-3xl px-4 py-6" :data-hydrated="isMounted ? '' : undefined">
    <UButton
      :to="localePath('/')"
      icon="i-lucide-arrow-left"
      variant="ghost"
      color="neutral"
      class="mb-4"
    >
      {{ $t('menu.nav.week') }}
    </UButton>

    <PlannerWeekChooser class="rise mb-5" />
    <PlannerAutoCompose class="rise mb-5" />

    <PlannerStepBar />

    <!-- Never the menu's own targets while the profile is still on its way:
         showing 3100 kcal and swapping it for 2939 tells the reader a number
         they may already have taken for the answer. -->
    <USkeleton v-if="step === 0 && isLoadingProfile" class="mt-5 h-20 rounded-lg" />
    <span v-if="step === 0 && isLoadingProfile" class="sr-only">
      {{ $t('accessibility.loading') }}
    </span>

    <PlannerTargetsAlert
      v-else-if="step === 0"
      class="rise mt-5"
      :kcal="targets.kcal"
      :protein="targets.protein"
      :is-personalised="isPersonalised"
    />

    <!-- One picker per screen. The afternoon en-cas used to be two lists on one
         screen — the second went unseen — and are now a single "Goûter et
         collation" list, two picks that fill both slots. -->
    <PlannerStepPickers
      v-if="currentGroups !== undefined"
      class="rise mt-6"
      :groups="currentGroups"
      :show-complete-hint="step === 0 && !hasAnyChoice"
      @complete="completeSelection"
    />

    <!-- The week, once the choices are made. -->
    <template v-else>
      <div class="rise mt-6">
        <PlannerWeekTitle
          :filled-count="filledDays.length"
          :day-count="dayOrder.length"
          :is-valid="isValid"
          :budget-status="budgetStatus"
        >
          <PlannerWeekActions
            :has-week="hasWeek"
            :is-valid="isValid"
            :is-improving="isImproving"
            :can-spread="canSpread"
            :just-saved="justSaved"
            :is-saving="isSaving"
            :can-save="canSave"
            @improve="improveWeek"
            @spread="spread"
            @save="saveAndView"
          />
        </PlannerWeekTitle>

        <PlannerLoadFailed v-if="loadFailed" @retry="loadFromAccount" />

        <PlannerSaveStatus
          :has-week="hasWeek"
          :state="saveState"
          :saved-label="savedLabel"
          :week-label="labelOf(plannerWeek).toLowerCase()"
        />
      </div>

      <p v-if="!hasWeek" class="mt-3 text-sm text-muted">{{ $t('planner.spreadBlocked') }}</p>

      <section v-else class="mt-4 space-y-4">
        <PlannerDayPlanner
          v-for="(day, index) in days"
          :key="day.key"
          :day="day"
          :index="index"
          :default-open="index === 0"
        />
      </section>

      <LazyPlannerHouseholdBalance v-if="hasWeek" hydrate-on-visible />
    </template>

    <PlannerActionBar
      :step="step"
      :is-last-step="isLastStep"
      :can-leave-step="canLeaveStep"
      :missing="missing"
      @back="goBack"
      @next="onNext"
    />
  </div>
</template>
