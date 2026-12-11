import { FIELDS } from '@/shared/constants/card';
import { cellText } from './cellText';

const field = (id: string) => FIELDS.find((f) => f.id === id)!;

describe('cellText', () => {
  it('formats each field kind compactly', () => {
    expect(cellText(field('sadness'), { sadness: 4 }).short).toBe('4');
    expect(cellText(field('actSelfHarm'), { actSelfHarm: 'no' }).short).toBe(
      'N',
    );
    expect(cellText(field('meds'), { meds: 'not-taking' }).spoken).toBe(
      'not taking',
    );
    expect(cellText(field('reviewed'), { reviewed: true }).spoken).toBe(
      'checked',
    );
    expect(
      cellText(field('drugAmount'), { drugAmount: '2 beers' }).spoken,
    ).toBe('2 beers');
    expect(cellText(field('sadness'), undefined)).toEqual({
      short: '',
      spoken: 'empty',
    });
  });
});

describe('cellText times', () => {
  it('splits clock time from am/pm when the locale uses it', () => {
    const t = cellText(
      FIELDS.find((f) => f.id === 'sleptAt')!,
      { sleptAt: '23:30' },
    );
    expect(t.spoken).toMatch(/11:30|23:30/);
    if (t.sub) expect(t.sub).toBe('pm');
  });
});
