import { diaryStore, WEEK_PREFIX } from './diaryStore';

const W = '2026-12-07';

describe('diaryStore', () => {
  beforeEach(() => {
    localStorage.clear();
    diaryStore.reload();
  });

  it('returns an empty week without storing it', () => {
    const week = diaryStore.getWeek(W);
    expect(week.days).toEqual({});
    expect(localStorage.getItem(WEEK_PREFIX + W)).toBeNull();
  });

  it('saves a day patch and persists it', () => {
    diaryStore.updateDay(W, 'thu', { sadness: 4, skills: [1, 13] });
    expect(diaryStore.getWeek(W).days.thu).toEqual({
      sadness: 4,
      skills: [1, 13],
    });
    expect(JSON.parse(localStorage.getItem(WEEK_PREFIX + W)!).days.thu).toEqual(
      { sadness: 4, skills: [1, 13] },
    );
  });

  it('clears a field when patched with undefined and drops empty weeks', () => {
    diaryStore.updateDay(W, 'mon', { joy: 3 });
    diaryStore.updateDay(W, 'mon', { joy: undefined });
    expect(diaryStore.getSnapshot().weeks[W]).toBeUndefined();
    expect(localStorage.getItem(WEEK_PREFIX + W)).toBeNull();
  });

  it('notifies subscribers with a new snapshot', () => {
    const before = diaryStore.getSnapshot();
    const listener = vi.fn();
    const unsubscribe = diaryStore.subscribe(listener);
    diaryStore.updateWeekly(W, { urgeQuit: 1 });
    expect(listener).toHaveBeenCalledTimes(1);
    expect(diaryStore.getSnapshot()).not.toBe(before);
    unsubscribe();
  });

  it('carries custom labels forward to new weeks', () => {
    diaryStore.setLabels(W, { urge1: 'Isolate' });
    expect(diaryStore.getWeek('2026-12-14').labels.urge1).toBe('Isolate');
    expect(diaryStore.getWeek('2026-11-30').labels.urge1).toBe('');
  });

  it('keeps old labels when a later week is renamed', () => {
    diaryStore.setLabels(W, { urge1: 'Isolate' });
    diaryStore.setLabels('2026-12-14', { urge1: 'Skip meals' });
    expect(diaryStore.getWeek(W).labels.urge1).toBe('Isolate');
  });

  it('ignores invalid stored weeks on load', () => {
    localStorage.setItem(
      WEEK_PREFIX + W,
      JSON.stringify({ start: W, days: { mon: { joy: 9 } } }),
    );
    diaryStore.reload();
    expect(diaryStore.getSnapshot().weeks[W]).toBeUndefined();
  });

  it('clears all data but leaves other apps alone', () => {
    localStorage.setItem('other', '1');
    diaryStore.updateDay(W, 'mon', { joy: 3 });
    diaryStore.updateSettings({ theme: 'dark' });
    diaryStore.clearAll();
    expect(diaryStore.getSnapshot().weeks).toEqual({});
    expect(diaryStore.getSnapshot().settings.theme).toBe('system');
    expect(localStorage.getItem('other')).toBe('1');
  });
});
