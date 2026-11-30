// The numbers and words the weekly card is drawn from, read afresh at each
// draw so a language switch is picked up.
export const useWeekShareCardData = (menu: () => Menu): (() => WeekShareData) => {
  const { t, locale } = useNuxtApp().$i18n;
  const { sumMacros } = useNutrition();

  const averageMacros = computed((): Macros => {
    const days = menu().days;
    if (days.length === 0) return { kcal: 0, protein: 0, fat: 0, carbs: 0, fiber: 0 };

    const total = sumMacros(days.map((day): Macros => day.macros));
    const count = days.length;
    return {
      kcal: total.kcal / count,
      protein: total.protein / count,
      fat: total.fat / count,
      carbs: total.carbs / count,
      fiber: total.fiber / count,
    };
  });

  const weekLabel = computed((): string =>
    new Date(`${menu().weekOf}T00:00:00`).toLocaleDateString(locale.value, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
  );

  return (): WeekShareData => ({
    wordmark: t('menu.brand'),
    weekLabel: `${t('weekShare.weekOf')} ${weekLabel.value}`,
    avgKcal: averageMacros.value.kcal,
    kcalUnitLabel: t('menu.unit.kcal'),
    avgMacros: averageMacros.value,
    macroLabels: {
      protein: t('menu.macroShort.protein'),
      carbs: t('menu.macroShort.carbs'),
      fat: t('menu.macroShort.fat'),
    },
    totalPrice: menu().totalPrice,
    budgetLabel: t('menu.budget'),
    recipeCount: menu().recipes.length,
    recipesLabel: t('menu.recipeCount'),
    footer: t('weekShare.footer'),
  });
};
