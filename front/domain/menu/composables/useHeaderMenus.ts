import type { DropdownMenuItem } from '@nuxt/ui';
import type { HeaderMenus, LanguageItem } from '../types/header-menus.type';

// What the header's two menus know besides drawing: the languages on offer and
// the one in use, and the entries of the account menu.
export const useHeaderMenus = (): HeaderMenus => {
  const { locale, locales, setLocale, t } = useNuxtApp().$i18n;
  const localePath = useLocalePath();
  const { user, signOut } = useAuth();
  const { reportError } = useErrorReporting();
  const { open: openBugReport } = useBugReport();
  const { open: openImprovement } = useImprovement();
  const { isAdmin } = useAdmin();

  // Initials, because nothing else identifies the account at a glance and the
  // name is not always there — a Google account without one still has an address.
  const initials = computed((): string => {
    const source = user.value?.name ?? user.value?.email ?? '';
    const words = source.split(/[\s@.]+/).filter(Boolean);
    return words
      .slice(0, 2)
      .map((word): string => word.charAt(0).toUpperCase())
      .join('');
  });

  const languageItems = computed((): LanguageItem[] =>
    locales.value.map((entry): LanguageItem => ({
      label: entry.name ?? entry.code,
      value: entry.code,
    })),
  );

  const currentLocale = computed({
    get: (): string => locale.value,
    set: (value: string): void => {
      const match = locales.value.find((entry): boolean => entry.code === value);
      if (match === undefined) return;
      setLocale(match.code).catch((failure: unknown): void =>
        reportError('menu:setLocale', failure),
      );
    },
  });

  // The profile is not a standing tab any more: reached from the avatar, where an
  // account's own settings belong. Built here rather than in the template so the
  // admin entries can simply not exist for everybody else.
  const accountItems = computed((): DropdownMenuItem[][] => [
    [{ label: user.value?.name ?? user.value?.email ?? '', type: 'label' as const }],
    [{ label: t('profile.nav'), icon: 'i-lucide-user-round', to: localePath('/profil') }],
    [
      { label: t('improvement.open'), icon: 'i-lucide-lightbulb', onSelect: openImprovement },
      { label: t('bugReport.open'), icon: 'i-lucide-bug', onSelect: openBugReport },
      ...(isAdmin.value
        ? [
            {
              label: t('bugReport.admin.title'),
              icon: 'i-lucide-list-checks',
              to: localePath('/signalements'),
            },
            {
              label: t('improvement.admin.title'),
              icon: 'i-lucide-sparkles',
              to: localePath('/ameliorations'),
            },
          ]
        : []),
    ],
    [{ label: t('auth.signOut'), icon: 'i-lucide-log-out', onSelect: signOut }],
  ]);

  return { initials, languageItems, currentLocale, accountItems };
};
