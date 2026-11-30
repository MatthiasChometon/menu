import { describe, expect, it } from 'vitest';
import { charactersOf, noteSerializer, truncated } from './note-text';

describe('the characters of a note', () => {
  it('counts what a reader sees as one character as one', () => {
    expect(charactersOf('a🌶️b')).toHaveLength(3);
    expect(charactersOf('👨‍👩‍👧')).toHaveLength(1);
  });

  it('cuts a long note at 400 characters, never inside one', () => {
    const note = `${'a'.repeat(399)}🌶️extra`;

    expect(truncated(note)).toBe(`${'a'.repeat(399)}🌶️`);
    expect(truncated('short')).toBe('short');
  });
});

describe('the stored note', () => {
  it('is read back bounded and written as the bare text', () => {
    expect(noteSerializer.read('a'.repeat(500))).toHaveLength(400);
    expect(noteSerializer.write('moins de piment')).toBe('moins de piment');
  });
});
