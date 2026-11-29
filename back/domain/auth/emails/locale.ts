import type { Locale } from './locale.type';

export const resolveLocale = (locale: string): Locale => (locale === 'en' ? 'en' : 'fr');
