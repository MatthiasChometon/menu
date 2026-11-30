import type { ComputedRef, Ref } from 'vue';

/** What a day card reads off `useDayFixes`. */
export type DayFixes = {
  openMacro: Ref<keyof Macros | undefined>;
  fixes: ComputedRef<MacroSwap[]>;
  askAbout: (verdict: MacroVerdict) => void;
  takeFix: (fix: MacroSwap) => void;
};
