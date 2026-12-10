// The single source of truth for diary data. Weeks are kept in memory and
// written through to localStorage, one key per week. React reads it with
// useSyncExternalStore (see shared/hooks/useDiary).
import {
  DEFAULT_SETTINGS,
  EMPTY_LABELS,
  SettingsSchema,
  WeekSchema,
  type CustomLabels,
  type DayEntry,
  type Settings,
  type Week,
  type WeeklyEntry,
} from '@/shared/types/diary';
import type { DayKey } from '@/shared/constants/card';
import { storage } from './storage';

export const KEY_PREFIX = 'skillful:';
export const WEEK_PREFIX = `${KEY_PREFIX}week:`;
export const SETTINGS_KEY = `${KEY_PREFIX}settings`;

export type DiarySnapshot = {
  /** Stored weeks keyed by their Monday (YYYY-MM-DD). */
  weeks: Readonly<Record<string, Week>>;
  settings: Settings;
};

type Listener = () => void;

const listeners = new Set<Listener>();
let snapshot: DiarySnapshot = load();
let lastWriteFailed = false;

function load(): DiarySnapshot {
  const weeks: Record<string, Week> = {};
  for (const key of storage.keys(WEEK_PREFIX)) {
    const week = storage.get(key, WeekSchema);
    if (week && key === WEEK_PREFIX + week.start) weeks[week.start] = week;
  }
  const settings =
    storage.get(SETTINGS_KEY, SettingsSchema) ?? DEFAULT_SETTINGS;
  return { weeks, settings };
}

function emit() {
  for (const listener of listeners) listener();
}

function persistWeek(week: Week) {
  const key = WEEK_PREFIX + week.start;
  lastWriteFailed = isEmptyWeek(week)
    ? (storage.remove(key), false)
    : !storage.set(key, week);
}

function commitWeek(week: Week) {
  const weeks = { ...snapshot.weeks };
  if (isEmptyWeek(week)) delete weeks[week.start];
  else weeks[week.start] = week;
  snapshot = { ...snapshot, weeks };
  persistWeek(week);
  emit();
}

function isEmptyRecord(obj: object): boolean {
  return Object.values(obj).every(
    (v) => v === undefined || (Array.isArray(v) && v.length === 0) || v === '',
  );
}

export function isEmptyDay(day: DayEntry | undefined): boolean {
  return !day || isEmptyRecord(day);
}

function isEmptyWeek(week: Week): boolean {
  return (
    Object.values(week.days).every((d) => isEmptyDay(d)) &&
    isEmptyRecord(week.weekly) &&
    isEmptyRecord(week.labels)
  );
}

/** Remove undefined, empty strings and empty arrays so stored data stays small. */
function compact<T extends object>(obj: T): T {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === '' || (Array.isArray(v) && v.length === 0))
      continue;
    out[k] = v;
  }
  return out as T;
}

/** Custom labels carry forward from the most recent earlier week. */
function inheritedLabels(start: string): CustomLabels {
  const earlier = Object.keys(snapshot.weeks)
    .filter((s) => s < start)
    .sort();
  const prev = earlier.length
    ? snapshot.weeks[earlier[earlier.length - 1]!]
    : undefined;
  return prev ? { ...prev.labels } : { ...EMPTY_LABELS };
}

export const diaryStore = {
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  getSnapshot(): DiarySnapshot {
    return snapshot;
  },

  /** True if the most recent write to localStorage failed (storage full or blocked). */
  lastWriteFailed(): boolean {
    return lastWriteFailed;
  },

  /** A stored week, or an empty one with labels carried forward. Never stores anything. */
  getWeek(start: string): Week {
    return (
      snapshot.weeks[start] ?? {
        start,
        days: {},
        weekly: {},
        labels: inheritedLabels(start),
        updatedAt: 0,
      }
    );
  },

  updateDay(start: string, day: DayKey, patch: Partial<DayEntry>) {
    const week = diaryStore.getWeek(start);
    const next = compact({ ...week.days[day], ...patch });
    const days = { ...week.days };
    if (isEmptyDay(next)) delete days[day];
    else days[day] = next;
    commitWeek({ ...week, days, updatedAt: Date.now() });
  },

  updateWeekly(start: string, patch: Partial<WeeklyEntry>) {
    const week = diaryStore.getWeek(start);
    const weekly = compact({ ...week.weekly, ...patch });
    commitWeek({ ...week, weekly, updatedAt: Date.now() });
  },

  /** Rename custom urges/actions for this week. Later empty weeks inherit them. */
  setLabels(start: string, patch: Partial<CustomLabels>) {
    const week = diaryStore.getWeek(start);
    const labels = { ...week.labels, ...patch };
    commitWeek({ ...week, labels, updatedAt: Date.now() });
  },

  updateSettings(patch: Partial<Settings>) {
    const settings = SettingsSchema.parse({ ...snapshot.settings, ...patch });
    snapshot = { ...snapshot, settings };
    lastWriteFailed = !storage.set(SETTINGS_KEY, settings);
    emit();
  },

  /** Add or replace weeks (used by import). Returns how many were written. */
  putWeeks(weeks: Week[]): number {
    const next = { ...snapshot.weeks };
    let count = 0;
    for (const week of weeks) {
      next[week.start] = week;
      if (storage.set(WEEK_PREFIX + week.start, week)) count++;
    }
    snapshot = { ...snapshot, weeks: next };
    emit();
    return count;
  },

  clearWeek(start: string) {
    storage.remove(WEEK_PREFIX + start);
    const weeks = { ...snapshot.weeks };
    delete weeks[start];
    snapshot = { ...snapshot, weeks };
    emit();
  },

  /** Delete every Skillful key on this device. */
  clearAll() {
    storage.clear(KEY_PREFIX);
    snapshot = { weeks: {}, settings: DEFAULT_SETTINGS };
    emit();
  },

  /** Re-read from localStorage (another tab changed it, or tests). */
  reload() {
    snapshot = load();
    emit();
  },
};

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === null || event.key.startsWith(KEY_PREFIX))
      diaryStore.reload();
  });
}
