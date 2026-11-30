import { describe, expect, it } from 'vitest';
import { asSection, sectionsOf } from './legal-sections';

const asText = (value: unknown): string => (typeof value === 'string' ? value : '');

describe('the sections of a legal document', () => {
  it('reads a title and its paragraphs', () => {
    expect(asSection({ title: 'Hosting', body: ['One', 'Two'] }, asText)).toEqual({
      title: 'Hosting',
      body: ['One', 'Two'],
    });
  });

  it('drops an entry that has no body', () => {
    expect(asSection({ title: 'Hosting' }, asText)).toBeUndefined();
    expect(asSection('text', asText)).toBeUndefined();
    expect(asSection(undefined, asText)).toBeUndefined();
  });

  it('keeps only the entries that are sections, in order', () => {
    const raw = [{ title: 'A', body: ['a'] }, 'noise', { title: 'B', body: [] }];

    expect(sectionsOf(raw, asText).map((section): string => section.title)).toEqual(['A', 'B']);
  });

  it('is empty when the messages are not a list', () => {
    expect(sectionsOf({ title: 'A' }, asText)).toEqual([]);
  });
});
