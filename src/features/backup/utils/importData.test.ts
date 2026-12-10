import { DEFAULT_SETTINGS, type Week } from '@/shared/types/diary';
import { buildExport } from './exportData';
import { parseBackup } from './importData';

const week: Week = {
  start: '2026-12-07',
  days: { thu: { sadness: 4, skills: [1, 13], actSelfHarm: 'no' } },
  weekly: { urgeQuit: 1, homework: 'Practice TIPP' },
  labels: { urge1: 'Isolate', urge2: '', action1: '', action2: '' },
  updatedAt: 1,
};

describe('parseBackup', () => {
  it('round-trips a Skillful export', () => {
    const file = buildExport({
      weeks: { [week.start]: week },
      settings: DEFAULT_SETTINGS,
    });
    const result = parseBackup(JSON.stringify(file));
    expect(result.ok && result.source).toBe('skillful');
    expect(result.ok && result.weeks).toEqual([week]);
  });

  it('reads a backup from the group diary card site', () => {
    const groupFile = {
      kind: 'dbt-diary-card',
      saved: 1796943240744,
      data: {
        'dbtm-diary:2026-12-07': {
          days: {
            '3': {
              si: 0,
              misery: 2,
              sadness: 4,
              act_selfharm: 'no',
              urge0: 3,
              meds: 'none',
              sleep: '23:30',
              drug_amt: '2 beers',
              skilluse: 5,
              skills: [1, 13],
            },
          },
          week: {
            w_quit: 1,
            w_emotions: 3,
            homework: 'TIPP',
            increase: 'walks',
          },
          saved: 1796943222392,
        },
        'dbtm-diary-settings': { urges: ['Isolate', ''], actions: ['', ''] },
      },
    };
    const result = parseBackup(JSON.stringify(groupFile));
    if (!result.ok) throw new Error(result.error);
    expect(result.source).toBe('group-site');
    expect(result.skipped).toBe(0);
    const [imported] = result.weeks;
    expect(imported?.start).toBe('2026-12-07');
    expect(imported?.labels.urge1).toBe('Isolate');
    expect(imported?.days.thu).toEqual({
      urgeSi: 0,
      misery: 2,
      sadness: 4,
      actSelfHarm: 'no',
      urgeCustom1: 3,
      meds: 'not-taking',
      sleptAt: '23:30',
      drugAmount: '2 beers',
      skillUse: 5,
      skills: [1, 13],
    });
    expect(imported?.weekly).toEqual({
      urgeQuit: 1,
      beliefEmotions: 3,
      homework: 'TIPP',
      increase: 'walks',
    });
  });

  it('keeps good values and counts bad ones from the group site', () => {
    const result = parseBackup(
      JSON.stringify({
        kind: 'dbt-diary-card',
        data: {
          'dbtm-diary:2026-12-07': {
            days: { '0': { joy: 9, love: 2, mystery: 1 }, '9': { joy: 1 } },
          },
        },
      }),
    );
    if (!result.ok) throw new Error(result.error);
    expect(result.weeks[0]?.days.mon).toEqual({ love: 2 });
    expect(result.skipped).toBe(3);
  });

  it('rejects files that are not backups', () => {
    expect(parseBackup('not json').ok).toBe(false);
    expect(parseBackup('{"hello":"world"}').ok).toBe(false);
    expect(parseBackup('{"kind":"dbt-diary-card","data":{}}').ok).toBe(false);
  });

  it('rejects a damaged Skillful backup with a clear message', () => {
    const result = parseBackup(
      JSON.stringify({ app: 'skillful', version: 1, weeks: [{ start: 'x' }] }),
    );
    expect(!result.ok && result.error).toMatch(/damaged/);
  });
});
