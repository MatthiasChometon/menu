import { beforeEach, describe, expect, it } from 'vitest';
import { useWeekPickerLabels } from './useWeekPickerLabels';

const TODAY = new Date('2026-08-20T12:00:00Z');

beforeEach(async () => {
  await useNuxtApp().$i18n.setLocale('fr');
});

describe('useWeekPickerLabels', () => {
  it('names a week by its date until today is known', () => {
    const { nameOf, subtitleOf } = useWeekPickerLabels(ref<Date | undefined>());

    expect(nameOf('2026-08-20')).toBe(
      useWeekPickerLabels(ref<Date | undefined>()).dateOf('2026-08-20'),
    );
    expect(subtitleOf('2026-08-20')).toBeUndefined();
  });

  it('names the current week and says which date it starts on', () => {
    const { nameOf, subtitleOf, dateOf } = useWeekPickerLabels(ref<Date | undefined>(TODAY));

    expect(nameOf('2026-08-20')).not.toBe(dateOf('2026-08-20'));
    expect(subtitleOf('2026-08-20')).toContain(dateOf('2026-08-20'));
  });

  it('leaves a far week as its bare date with no subtitle', () => {
    const { nameOf, subtitleOf, dateOf } = useWeekPickerLabels(ref<Date | undefined>(TODAY));

    expect(nameOf('2026-09-10')).toBe(dateOf('2026-09-10'));
    expect(subtitleOf('2026-09-10')).toBeUndefined();
  });
});
