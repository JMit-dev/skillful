import {
  addDays,
  dateOfDay,
  dayKeyOf,
  formatWeekRange,
  toIsoDate,
  weekStartOf,
} from './dates';

describe('dates', () => {
  it('formats local dates without shifting to UTC', () => {
    expect(toIsoDate(new Date(2026, 11, 10, 23, 59))).toBe('2026-12-10');
  });

  it('finds the Monday of a week', () => {
    expect(weekStartOf('2026-12-10')).toBe('2026-12-07');
    expect(weekStartOf('2026-12-07')).toBe('2026-12-07');
    expect(weekStartOf('2026-12-13')).toBe('2026-12-07');
  });

  it('maps dates to day keys', () => {
    expect(dayKeyOf('2026-12-07')).toBe('mon');
    expect(dayKeyOf('2026-12-13')).toBe('sun');
  });

  it('adds days across month and year boundaries', () => {
    expect(addDays('2026-12-28', 6)).toBe('2027-01-03');
    expect(dateOfDay('2026-12-07', 'thu')).toBe('2026-12-10');
  });

  it('formats a week range', () => {
    expect(formatWeekRange('2026-12-07')).toMatch(/Dec 7 – 13/);
    expect(formatWeekRange('2026-12-28')).toMatch(/Dec 28 – Jan 3/);
  });
});
