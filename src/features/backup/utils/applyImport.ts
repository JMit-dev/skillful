import type { Week } from '@/shared/types/diary';
import { diaryStore } from '@/shared/utils/diaryStore';
import type { ImportResult } from './importData';

type Ok = Extract<ImportResult, { ok: true }>;

/** Weeks in the file that would replace weeks already on this device. */
export function findConflicts(weeks: Week[]): string[] {
  const existing = diaryStore.getSnapshot().weeks;
  return weeks.map((w) => w.start).filter((start) => start in existing);
}

/** Write imported weeks (replacing matching weeks) and restore settings. */
export function applyImport(result: Ok): number {
  const written = diaryStore.putWeeks(result.weeks);
  if (result.settings) {
    // Keep the current theme so restoring a backup doesn't flip the screen.
    const { theme: _theme, ...rest } = result.settings;
    diaryStore.updateSettings(rest);
  }
  return written;
}
