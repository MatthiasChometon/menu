import type { WatchSource } from 'vue';

// What leaves the app must match what is on screen: a card is drawn once
// mounted, then again whenever the colour mode, the language or anything the
// caller names changes.
export const useCardRedraw = (redraw: () => Promise<void>, sources: WatchSource[] = []): void => {
  const colorMode = useColorMode();
  const { locale } = useNuxtApp().$i18n;

  onMounted(redraw);
  watch([(): string => colorMode.value, locale, ...sources], redraw);
};
