import { DEFAULT_SETTINGS, type Week } from '@/shared/types/diary';
import { diaryStore } from '@/shared/utils/diaryStore';
import { applyImport, findConflicts } from './applyImport';

const week = (start: string, joy: number): Week => ({
  start,
  days: { mon: { joy } },
  weekly: {},
  labels: { urge1: '', urge2: '', action1: '', action2: '' },
  updatedAt: 1,
});

describe('applyImport', () => {
  beforeEach(() => {
    localStorage.clear();
    diaryStore.reload();
  });

  it('reports weeks that would be replaced', () => {
    diaryStore.updateDay('2026-12-07', 'mon', { joy: 1 });
    expect(
      findConflicts([week('2026-12-07', 3), week('2026-11-30', 2)]),
    ).toEqual(['2026-12-07']);
  });

  it('writes weeks and keeps the current theme', () => {
    diaryStore.updateSettings({ theme: 'dark' });
    const written = applyImport({
      ok: true,
      source: 'skillful',
      weeks: [week('2026-12-07', 3)],
      settings: { ...DEFAULT_SETTINGS, theme: 'light', name: 'Sam' },
      skipped: 0,
    });
    expect(written).toBe(1);
    const { weeks, settings } = diaryStore.getSnapshot();
    expect(weeks['2026-12-07']?.days.mon?.joy).toBe(3);
    expect(settings.theme).toBe('dark');
    expect(settings.name).toBe('Sam');
  });
});
