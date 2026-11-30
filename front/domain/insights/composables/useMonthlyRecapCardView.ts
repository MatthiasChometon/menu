import type { Menu } from '../../menu/types/menu.type';
import type { MonthlyCardData } from '../types/monthly-card.type';
import { budgetValueOf, weightValueOf } from '../rules/monthly-card-values';
import type { MonthlyRecap } from './useMonthlyRecap';

// What the monthly recap card does once on screen: the recap it shows, its
// drawing kept up to date, and saving or sharing it.
export const useMonthlyRecapCardView = (
  canvas: Readonly<Ref<HTMLCanvasElement | null>>,
): {
  recap: ComputedRef<MonthlyRecap | undefined>;
  hasEntriesFailed: Readonly<Ref<boolean>>;
  hasHistoryFailed: Readonly<Ref<boolean>>;
  refreshEntries: () => Promise<void>;
  dismissFailure: () => void;
  hasFailed: Ref<boolean>;
  isSharing: Ref<boolean>;
  canShareFiles: () => boolean;
  onDownload: () => Promise<void>;
  onShare: () => Promise<void>;
} => {
  const { history, hasFailed: hasHistoryFailed, dismissFailure } = useAdherence(undefined);
  const { entries, hasFailed: hasEntriesFailed, refresh: refreshEntries } = useWeightLog();
  const { menuOf } = useMenu();
  const { recapOf } = useMonthlyRecap();
  const { draw, downloadOrFail, shareOrFail, canShareFiles } = useMonthlyRecapCard();
  const { nameOf } = useFoodFormat();
  const { t } = useNuxtApp().$i18n;
  const isSharing = ref(false);

  // A card that could not be drawn or turned into an image is said out loud: a
  // button that does nothing reads as a broken page.
  const { hasFailed, run } = useAttempt('insights.recap.export');

  const eatenCountOf = (weekOf: string, menu: Menu, recipeId: string): number =>
    useCookingLog(weekOf).eatenCountOf(menu, recipeId);

  const recap = computed((): MonthlyRecap | undefined =>
    recapOf(history.value, entries.value, menuOf, eatenCountOf),
  );

  const dataOf = (current: MonthlyRecap): MonthlyCardData => ({
    wordmark: t('menu.brand'),
    title: t('insights.recap.cardTitle'),
    weightLabel: t('insights.recap.weight'),
    weightValue: weightValueOf(current),
    adherenceLabel: t('insights.recap.adherence'),
    adherenceValue: `${Math.round(current.averageAdherenceRate * 100)}%`,
    budgetLabel: t('insights.recap.budget'),
    budgetValue: budgetValueOf(current),
    dishesLabel: t('insights.recap.dishes'),
    dishNames: current.favoriteDishes.map((recipe): string => nameOf(recipe)),
    footer: t('insights.recap.footer'),
  });

  const drawCard = async (): Promise<void> => {
    if (canvas.value === null || recap.value === undefined) return;
    await draw(canvas.value, dataOf(recap.value));
  };

  useCardRedraw((): Promise<void> => run(drawCard), [recap]);

  // The day the file is saved, on the Paris calendar: the UTC day would name a
  // card made after midnight in Paris with yesterday's date.
  const filename = (): string => `menu-bilan-${startOf(new Date())}.png`;

  const { download, share } = useCardExport({
    canvas: (): HTMLCanvasElement | null => canvas.value,
    draw: drawCard,
    filename,
    downloadOrFail,
    shareOrFail,
  });

  const onDownload = (): Promise<void> => run(download);

  const onShare = async (): Promise<void> => {
    isSharing.value = true;
    try {
      await run(async (): Promise<void> => {
        await share();
      });
    } finally {
      isSharing.value = false;
    }
  };

  return {
    recap,
    hasEntriesFailed,
    hasHistoryFailed,
    refreshEntries,
    dismissFailure,
    hasFailed,
    isSharing,
    canShareFiles,
    onDownload,
    onShare,
  };
};
