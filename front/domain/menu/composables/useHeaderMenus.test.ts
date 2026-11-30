import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useHeaderMenus } from './useHeaderMenus';

beforeEach(async () => {
  await useNuxtApp().$i18n.setLocale('fr');
});

describe('useHeaderMenus', () => {
  it('offers every language of the app, by its own name', () => {
    const { languageItems } = useHeaderMenus();

    expect(languageItems.value.map((item): string => item.value).sort()).toEqual(
      useNuxtApp()
        .$i18n.locales.value.map((entry): string => entry.code)
        .sort(),
    );
  });

  it('switches the language and ignores one the app does not have', async () => {
    const { currentLocale } = useHeaderMenus();

    currentLocale.value = 'xx';
    expect(currentLocale.value).toBe('fr');

    currentLocale.value = 'en';
    await vi.waitFor((): void => expect(currentLocale.value).toBe('en'));
  });

  it('always offers the profile and the sign-out entry', () => {
    const { accountItems } = useHeaderMenus();
    const labels = accountItems.value.flat().map((item): string | undefined => item.label);

    expect(labels).toContain(useNuxtApp().$i18n.t('profile.nav'));
    expect(labels).toContain(useNuxtApp().$i18n.t('auth.signOut'));
  });
});
