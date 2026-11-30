import type { DropdownMenuItem } from '@nuxt/ui';
import type { ComputedRef, WritableComputedRef } from 'vue';

export type LanguageItem = { label: string; value: string };

/** What the header's language and account menus read off `useHeaderMenus`. */
export type HeaderMenus = {
  initials: ComputedRef<string>;
  languageItems: ComputedRef<LanguageItem[]>;
  currentLocale: WritableComputedRef<string>;
  accountItems: ComputedRef<DropdownMenuItem[][]>;
};
