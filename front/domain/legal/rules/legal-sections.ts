import type { LegalSection } from '../types/legal.type';

export const asSection = (
  raw: unknown,
  asText: (value: unknown) => string,
): LegalSection | undefined => {
  if (typeof raw !== 'object' || raw === null) return undefined;
  const fields = new Map<string, unknown>(Object.entries(raw));
  const body = fields.get('body');
  if (!Array.isArray(body)) return undefined;

  return { title: asText(fields.get('title')), body: body.map(asText) };
};

export const sectionsOf = (raw: unknown, asText: (value: unknown) => string): LegalSection[] => {
  if (!Array.isArray(raw)) return [];

  return raw.flatMap((entry): LegalSection[] => {
    const section = asSection(entry, asText);

    return section === undefined ? [] : [section];
  });
};
