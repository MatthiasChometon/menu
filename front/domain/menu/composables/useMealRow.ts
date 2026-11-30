import type { DropdownMenuItem } from '@nuxt/ui';
import type { MealRowState } from '../types/meal-row.type';

// What a meal row knows besides drawing: its state (eaten, ready, reduced,
// left out) and the actions its menu offers. The row only draws.
export const useMealRow = (
  meal: () => FlexedMeal,
  dayKey: () => DayKey,
  leftoverTargets: () => DayKey[],
): MealRowState => {
  const { selectedWeek } = useSelectedWeek();
  const { t } = useNuxtApp().$i18n;
  const { dayLabel } = useMenuLabels();

  const { statusOf, isEaten, toggleEaten } = useCookingLog(selectedWeek);
  const { setEatingOut, setCheatMeal, clearOverride } = useMealOverrides(selectedWeek);
  const {
    hasLeftover,
    markLeftover,
    clearLeftover,
    useLeftoverHere,
    declineLeftover,
    clearDecision,
    assignedOriginOf,
    assignedTargetOf,
    assignLeftover,
    clearAssignment,
  } = useLeftovers(selectedWeek);

  const isReduced = computed((): boolean => meal().portionRatio < 0.85);

  const eaten = computed((): boolean => isEaten(dayKey(), meal().slot));

  // Ready means the pot exists: the dish was cooked, so this meal is a matter of
  // opening the fridge rather than starting a recipe.
  const isReady = computed((): boolean => statusOf(meal().recipe.id) === 'done');

  const isExcluded = computed((): boolean => meal().flex.excludedAs !== undefined);

  // A leftover standing here can come from the plain next-day nudge or from a
  // slot chosen on purpose; stopping it means undoing whichever one it was.
  const stopLeftover = (): void => {
    if (assignedOriginOf(dayKey(), meal().slot) !== undefined) {
      clearAssignment(dayKey(), meal().slot);
    } else clearDecision(dayKey(), meal().slot);
  };

  const leftoverItem = computed((): DropdownMenuItem =>
    meal().flex.isLeftover
      ? {
          label: t('menu.flex.leftover.stop'),
          icon: 'i-lucide-rotate-ccw',
          onSelect: stopLeftover,
        }
      : hasLeftover(dayKey(), meal().slot)
        ? {
            label: t('menu.flex.leftover.cancel'),
            icon: 'i-lucide-package-x',
            onSelect: (): void => clearLeftover(dayKey(), meal().slot),
          }
        : {
            label: t('menu.flex.leftover.mark'),
            icon: 'i-lucide-package',
            onSelect: (): void => markLeftover(dayKey(), meal().slot),
          },
  );

  // This dish's own leftovers, sent to a slot picked on purpose: already
  // reserved somewhere, offered to cancel; otherwise offered to every
  // compatible slot still ahead of it.
  const leftoverAssignmentItems = computed((): DropdownMenuItem[] => {
    const reservedFor = assignedTargetOf(dayKey(), meal().slot);
    if (reservedFor !== undefined) {
      return [
        {
          label: `${t('menu.flex.leftover.reservedFor')} ${dayLabel(reservedFor.day)}`,
          icon: 'i-lucide-package-check',
          onSelect: (): void => clearAssignment(reservedFor.day, reservedFor.slot),
        },
      ];
    }

    return leftoverTargets().map((targetDay): DropdownMenuItem => ({
      label: `${t('menu.flex.leftover.keepFor')} ${dayLabel(targetDay)}`,
      icon: 'i-lucide-package-plus',
      onSelect: (): void => assignLeftover(dayKey(), meal().slot, targetDay, meal().slot),
    }));
  });

  const menuItems = computed((): DropdownMenuItem[][] => {
    if (isExcluded.value) {
      return [
        [
          {
            label: t('menu.flex.override.undo'),
            icon: 'i-lucide-rotate-ccw',
            onSelect: (): void => clearOverride(dayKey(), meal().slot),
          },
        ],
      ];
    }

    return [
      [
        {
          label: t('menu.flex.override.eatingOut'),
          icon: 'i-lucide-utensils-crossed',
          onSelect: (): void => setEatingOut(dayKey(), meal().slot),
        },
        {
          label: t('menu.flex.override.cheatMeal'),
          icon: 'i-lucide-cookie',
          onSelect: (): void => setCheatMeal(dayKey(), meal().slot),
        },
      ],
      [leftoverItem.value],
      ...(leftoverAssignmentItems.value.length > 0 ? [leftoverAssignmentItems.value] : []),
    ];
  });

  return {
    isReduced,
    eaten,
    isReady,
    isExcluded,
    menuItems,
    toggleEaten,
    useLeftoverHere,
    declineLeftover,
  };
};
