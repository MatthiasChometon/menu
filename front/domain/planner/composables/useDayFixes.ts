// The question a day card can ask about one of its macros, and the swaps that
// answer it.
export const useDayFixes = (planner: Planner, day: () => PlannedDay): DayFixes => {
  const { applySwap, swapsForMacro } = planner;

  // Which macro the reader asked about. Naming one is what turns "fibres -33 %"
  // from a verdict into a question with an answer.
  const openMacro = ref<keyof Macros | undefined>(undefined);

  const fixes = computed((): MacroSwap[] =>
    openMacro.value === undefined ? [] : swapsForMacro(day(), openMacro.value),
  );

  const askAbout = (verdict: MacroVerdict): void => {
    openMacro.value = openMacro.value === verdict.macro ? undefined : verdict.macro;
  };

  const takeFix = (fix: MacroSwap): void => {
    applySwap(fix.swap);
    openMacro.value = undefined;
  };

  return { openMacro, fixes, askAbout, takeFix };
};
