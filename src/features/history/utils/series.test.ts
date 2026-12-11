import { EMPTY_LABELS, type Week } from '@/shared/types/diary';
import {
  average,
  dailySeries,
  recentWeekStarts,
  skillMarksPerWeek,
  topSkills,
} from './series';

const week = (start: string, days: Week['days']): Week => ({
  start,
  days,
  weekly: {},
  labels: EMPTY_LABELS,
  updatedAt: 1,
});

const weeks = {
  '2026-11-30': week('2026-11-30', { mon: { sadness: 2, skills: [1, 13] } }),
  '2026-12-07': week('2026-12-07', { thu: { sadness: 4, skills: [13] } }),
};

describe('history series', () => {
  it('lists recent week starts oldest first', () => {
    expect(recentWeekStarts(3, '2026-12-10')).toEqual([
      '2026-11-23',
      '2026-11-30',
      '2026-12-07',
    ]);
  });

  it('builds a daily series with gaps', () => {
    const points = dailySeries(weeks, ['2026-11-30', '2026-12-07'], 'sadness');
    expect(points).toHaveLength(14);
    expect(points[0]).toEqual({ date: '2026-11-30', value: 2 });
    expect(points[10]).toEqual({ date: '2026-12-10', value: 4 });
    expect(points[1]?.value).toBeUndefined();
    expect(average(points)).toBe(3);
  });

  it('counts skill marks and ranks skills', () => {
    const starts = ['2026-11-30', '2026-12-07'];
    expect(skillMarksPerWeek(weeks, starts).map((w) => w.count)).toEqual([
      2, 1,
    ]);
    expect(topSkills(weeks, starts)).toEqual([
      { id: 13, days: 2 },
      { id: 1, days: 1 },
    ]);
  });
});
