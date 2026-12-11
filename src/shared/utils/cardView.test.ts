import {
  DEFAULT_SETTINGS,
  EMPTY_LABELS,
  type Week,
} from '@/shared/types/diary';
import { filledDayCount, frequencyLabel, visibleFields } from './cardView';

describe('cardView', () => {
  it('hides unnamed custom fields and fields hidden in settings', () => {
    const ids = visibleFields(
      { ...DEFAULT_SETTINGS, hiddenFields: ['love'] },
      { ...EMPTY_LABELS, urge1: 'Isolate' },
    ).map((f) => f.id);
    expect(ids).toContain('urgeCustom1');
    expect(ids).not.toContain('urgeCustom2');
    expect(ids).not.toContain('love');
  });

  it('counts filled days and labels frequency like the paper card', () => {
    const week: Week = {
      start: '2026-12-07',
      days: { mon: { joy: 1 }, tue: {}, wed: { skills: [2] } },
      weekly: {},
      labels: EMPTY_LABELS,
      updatedAt: 0,
    };
    expect(filledDayCount(week)).toBe(2);
    expect(frequencyLabel(0)).toBe('Not yet');
    expect(frequencyLabel(1)).toBe('Once');
    expect(frequencyLabel(3)).toBe('2–3 times');
    expect(frequencyLabel(5)).toBe('4–6 times');
    expect(frequencyLabel(7)).toBe('Daily');
  });
});
