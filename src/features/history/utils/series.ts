import type { Week } from '@/shared/types/diary';
import type { DayEntry } from '@/shared/types/diary';
import { addDays, dayKeyOf, weekStartOf } from '@/shared/utils/dates';

export type Point = { date: string; value: number | undefined };

export type NumericKey = {
  [K in keyof DayEntry]-?: NonNullable<DayEntry[K]> extends number ? K : never;
}[keyof DayEntry];

/** Week starts (Mondays) for the last `count` weeks, oldest first, ending with this week. */
export function recentWeekStarts(count: number, today: string): string[] {
  const current = weekStartOf(today);
  return Array.from({ length: count }, (_, i) =>
    addDays(current, -7 * (count - 1 - i)),
  );
}

/** One point per day across the given weeks. Missing days have no value. */
export function dailySeries(
  weeks: Readonly<Record<string, Week>>,
  starts: string[],
  key: NumericKey,
): Point[] {
  const points: Point[] = [];
  for (const start of starts) {
    for (let i = 0; i < 7; i++) {
      const date = addDays(start, i);
      const value = weeks[start]?.days[dayKeyOf(date)]?.[key];
      points.push({ date, value });
    }
  }
  return points;
}

export function average(points: Point[]): number | undefined {
  const values = points.flatMap((p) =>
    p.value === undefined ? [] : [p.value],
  );
  if (values.length === 0) return undefined;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

/** Count of skill marks per week (one mark = one skill on one day). */
export function skillMarksPerWeek(
  weeks: Readonly<Record<string, Week>>,
  starts: string[],
): { start: string; count: number }[] {
  return starts.map((start) => ({
    start,
    count: Object.values(weeks[start]?.days ?? {}).reduce(
      (sum, d) => sum + (d?.skills?.length ?? 0),
      0,
    ),
  }));
}

/** Skills ranked by how many days they were practiced in the given weeks. */
export function topSkills(
  weeks: Readonly<Record<string, Week>>,
  starts: string[],
): { id: number; days: number }[] {
  const counts = new Map<number, number>();
  for (const start of starts) {
    for (const day of Object.values(weeks[start]?.days ?? {})) {
      for (const id of day?.skills ?? [])
        counts.set(id, (counts.get(id) ?? 0) + 1);
    }
  }
  return [...counts]
    .map(([id, days]) => ({ id, days }))
    .sort((a, b) => b.days - a.days || a.id - b.id);
}
