import { DAY_KEYS, type DayKey } from '@/shared/constants/card';

/** Local calendar date as YYYY-MM-DD (never UTC, so late-night entries land on the right day). */
export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function fromIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1);
}

export function addDays(iso: string, days: number): string {
  const date = fromIsoDate(iso);
  date.setDate(date.getDate() + days);
  return toIsoDate(date);
}

/** Monday of the week containing `date`. */
export function weekStartOf(date: Date | string): string {
  const d = typeof date === 'string' ? fromIsoDate(date) : new Date(date);
  const offset = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - offset);
  return toIsoDate(d);
}

export function dayKeyOf(date: Date | string): DayKey {
  const d = typeof date === 'string' ? fromIsoDate(date) : date;
  return DAY_KEYS[(d.getDay() + 6) % 7]!;
}

export function dateOfDay(weekStart: string, day: DayKey): string {
  return addDays(weekStart, DAY_KEYS.indexOf(day));
}

const monthDay = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
});
const monthDayYear = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

/** "Dec 7 – 13" or "Dec 28 – Jan 3". */
export function formatWeekRange(weekStart: string): string {
  const start = fromIsoDate(weekStart);
  const end = fromIsoDate(addDays(weekStart, 6));
  const startText = monthDay.format(start);
  const endText =
    start.getMonth() === end.getMonth()
      ? String(end.getDate())
      : monthDay.format(end);
  return `${startText} – ${endText}`;
}

export function formatDate(iso: string, withYear = false): string {
  return (withYear ? monthDayYear : monthDay).format(fromIsoDate(iso));
}
