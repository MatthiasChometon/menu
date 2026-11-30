import { sectionsOf } from '../rules/legal-sections';
import type { LegalNamespace, LegalSection, LegalTexts } from '../types/legal.type';

export const useLegalDocument = (
  namespace: () => LegalNamespace,
): {
  title: ComputedRef<string>;
  lead: ComputedRef<string>;
  sections: ComputedRef<LegalSection[]>;
} => {
  const { t, tm, rt } = useNuxtApp().$i18n;

  // Every key spelled out, one document at a time: a key assembled from the
  // namespace cannot be found by a search, nor checked against the locale files.
  const textsOf = (): LegalTexts => {
    switch (namespace()) {
      case 'notice':
        return {
          title: t('legal.notice.title'),
          lead: t('legal.notice.lead'),
          sections: tm('legal.notice.sections'),
        };
      case 'privacy':
        return {
          title: t('legal.privacy.title'),
          lead: t('legal.privacy.lead'),
          sections: tm('legal.privacy.sections'),
        };
      case 'terms':
        return {
          title: t('legal.terms.title'),
          lead: t('legal.terms.lead'),
          sections: tm('legal.terms.sections'),
        };
    }
  };

  const isMessage = (value: unknown): value is Parameters<typeof rt>[0] =>
    typeof value === 'object' && value !== null;

  // tm() hands back raw messages: plain strings when nothing needs resolving, and
  // compiled nodes otherwise. Reading both is what keeps the page from breaking
  // the day a comma turns a line into something vue-i18n decides to compile.
  const asText = (value: unknown): string => {
    if (typeof value === 'string') return value;
    if (isMessage(value)) return rt(value);

    return '';
  };

  const texts = computed((): LegalTexts => textsOf());

  return {
    title: computed((): string => texts.value.title),
    lead: computed((): string => texts.value.lead),
    sections: computed((): LegalSection[] => sectionsOf(texts.value.sections, asText)),
  };
};
