import { NOTE_MAX_LENGTH } from '../constants/note';

// What a reader sees as one character, however many code points it takes: a
// pepper with its variation selector, or a family emoji joined from several, is
// kept whole or dropped, never left half drawn. Built on first use, behind a
// guard: a browser without Intl.Segmenter must not fail when this module is
// loaded, and then counts code points, which still never cuts a surrogate pair.
let segmenter: Intl.Segmenter | undefined;

export const charactersOf = (text: string): string[] => {
  if (typeof Intl.Segmenter !== 'function') return Array.from(text);

  segmenter ??= new Intl.Segmenter(undefined, { granularity: 'grapheme' });

  return Array.from(segmenter.segment(text), ({ segment }): string => segment);
};

export const truncated = (raw: string): string =>
  charactersOf(raw).slice(0, NOTE_MAX_LENGTH).join('');

// Stored as the bare text, not as JSON: that is how every note already saved in
// a reader's browser was written, and reading it as JSON would lose them all.
// localStorage is the reader's browser, so what comes back is bounded: a hand
// edit or another tab cannot leave a megabyte behind a 400-character field. The
// count is in graphemes, so no character a reader sees is ever cut in half.
export const noteSerializer = {
  read: (raw: string): string => truncated(raw),
  write: (value: string): string => value,
};
