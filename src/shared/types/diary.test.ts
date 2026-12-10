import { DayEntrySchema, SettingsSchema, WeekSchema } from './diary';

describe('diary schemas', () => {
  it('accepts a full day entry', () => {
    const day = {
      urgeSi: 0,
      urgeSelfHarm: 2,
      actSelfHarm: 'no',
      drugUrge: 1,
      drugAmount: 'none',
      meds: 'not-taking',
      sleptAt: '23:30',
      wokeAt: '07:15',
      sadness: 4,
      skillUse: 5,
      reviewed: true,
      skills: [1, 13, 31],
    };
    expect(DayEntrySchema.parse(day)).toEqual(day);
  });

  it('rejects out-of-range ratings and skills', () => {
    expect(DayEntrySchema.safeParse({ sadness: 6 }).success).toBe(false);
    expect(DayEntrySchema.safeParse({ skillUse: 8 }).success).toBe(false);
    expect(DayEntrySchema.safeParse({ skills: [32] }).success).toBe(false);
    expect(DayEntrySchema.safeParse({ sleptAt: '25:00' }).success).toBe(false);
  });

  it('fills week defaults', () => {
    const week = WeekSchema.parse({ start: '2026-12-07' });
    expect(week.days).toEqual({});
    expect(week.labels.urge1).toBe('');
  });

  it('rejects unknown day keys', () => {
    expect(
      WeekSchema.safeParse({ start: '2026-12-07', days: { funday: {} } })
        .success,
    ).toBe(false);
  });

  it('fills settings defaults', () => {
    expect(SettingsSchema.parse({}).theme).toBe('system');
  });
});
