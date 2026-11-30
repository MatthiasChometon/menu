import { describe, expect, it } from 'vitest';
import { isEater, isObject, isSpend, isString } from './shopping.guards';

describe('shopping guards', () => {
  it('reads a string', () => {
    expect(isString('leek')).toBe(true);
    expect(isString(3)).toBe(false);
  });

  it('reads an object but not null', () => {
    expect(isObject({})).toBe(true);
    expect(isObject(null)).toBe(false);
    expect(isObject('x')).toBe(false);
  });

  it('reads an eater with an id, a name and a calorie target', () => {
    expect(isEater({ id: 'e1', name: 'Alex', targets: { kcal: 2000 } })).toBe(true);
    expect(isEater({ id: 'e1', name: 'Alex', targets: {} })).toBe(false);
    expect(isEater({ id: 1, name: 'Alex', targets: { kcal: 2000 } })).toBe(false);
    expect(isEater(null)).toBe(false);
  });

  it('reads nothing entered or a positive finite amount', () => {
    expect(isSpend(null)).toBe(true);
    expect(isSpend(42.5)).toBe(true);
    expect(isSpend(0)).toBe(false);
    expect(isSpend(Number.NaN)).toBe(false);
    expect(isSpend('12')).toBe(false);
  });
});
