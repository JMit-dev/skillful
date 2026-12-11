// A one-page, landscape version of the week laid out like the paper diary card.
import { Link, useParams } from 'react-router';
import {
  DAY_KEYS,
  DAY_NAMES,
  FIELDS,
  MODULES,
  MODULE_NAMES,
  RATING_5,
  SKILLS,
  SKILL_USE_7,
  type FieldDef,
} from '@/shared/constants/card';
import { Icon } from '@/shared/components/ui/Icon';
import { useSettings, useWeek } from '@/shared/hooks/useDiary';
import { useTheme } from '@/shared/hooks/useTheme';
import { IsoDateSchema, type DayEntry } from '@/shared/types/diary';
import {
  fieldShort,
  filledDayCount,
  frequencyLabel,
} from '@/shared/utils/cardView';
import {
  formatDate,
  formatWeekRange,
  toIsoDate,
  weekStartOf,
} from '@/shared/utils/dates';

const timeFormat = new Intl.DateTimeFormat(undefined, {
  hour: 'numeric',
  minute: '2-digit',
});

function printValue(field: FieldDef, day: DayEntry | undefined): string {
  const v = day?.[field.id as keyof DayEntry];
  if (v === undefined) return '';
  if (field.kind === 'yesno' || field.kind === 'meds')
    return v === 'yes' ? 'Y' : v === 'no' ? 'N' : 'Not taking';
  if (field.kind === 'check') return '✔';
  if (field.kind === 'time') {
    const [h, m] = String(v).split(':').map(Number);
    return timeFormat.format(new Date(2000, 0, 1, h, m));
  }
  return String(v);
}

const GROUPS: { title: string; ids: string[] }[] = [
  {
    title: 'Highest urge to (0–5)',
    ids: ['urgeSi', 'urgeSelfHarm', 'urgeCustom1', 'urgeCustom2'],
  },
  { title: 'Actions (Y/N)', ids: ['actSelfHarm', 'actCustom1', 'actCustom2'] },
  { title: 'Alcohol/drugs', ids: ['drugUrge', 'drugAmount'] },
  { title: 'Meds', ids: ['meds'] },
  { title: 'Sleep', ids: ['sleptAt', 'wokeAt'] },
  {
    title: 'Emotions (0–5)',
    ids: ['misery', 'sadness', 'fear', 'shame', 'anger', 'joy', 'love'],
  },
  { title: 'Skills', ids: ['skillUse', 'reviewed'] },
];

const FREQUENCIES = ['Daily', '4–6 times', '2–3 times', 'Once'];

/** Shorter column heads where the group title already says it. */
const PRINT_HEADS: Record<string, string> = {
  urgeSelfHarm: 'Self-harm',
  drugUrge: 'Urge',
  drugAmount: 'Amount / type',
  meds: 'Taken as prescribed?',
  sleptAt: 'Went to sleep',
  wokeAt: 'Woke up',
  skillUse: 'Skill use (0–7)',
  reviewed: 'R',
};

const cell = 'border border-black/70 px-1 py-0.5';

export function PrintPage() {
  const { start: param } = useParams();
  const parsed = IsoDateSchema.safeParse(param);
  const start = weekStartOf(
    parsed.success ? parsed.data : toIsoDate(new Date()),
  );
  const week = useWeek(start);
  const settings = useSettings();
  useTheme('light');
  const frequency = frequencyLabel(filledDayCount(week));
  const byId = new Map(FIELDS.map((f) => [f.id as string, f]));
  const w = week.weekly;
  const score = (n: number | undefined) =>
    n === undefined ? '___' : String(n);

  return (
    <div className="min-h-dvh bg-white text-black">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-4 print:hidden">
        <Link
          to={`/week/${start}`}
          className="inline-flex min-h-11 items-center gap-1 rounded-full bg-sunken px-4 font-bold"
        >
          <Icon name="chevronLeft" size={20} />
          Back to week
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 font-bold text-accent-ink"
        >
          <Icon name="print" size={20} />
          Print or save as PDF
        </button>
        <p className="text-sm text-muted">
          Tip: choose “Save as PDF” in the print window to keep a file.
        </p>
      </div>

      <div
        className="relative overflow-x-auto print:overflow-visible"
        tabIndex={0}
        role="region"
        aria-label="Printable diary card"
      >
        <article className="print-card mx-auto max-w-5xl min-w-[900px] px-4 pb-8 text-[11px] leading-tight print:max-w-none print:min-w-0 print:p-0">
          <table className="w-full border-collapse">
            <tbody>
              <tr>
                <td className={`${cell} w-[22%] text-center font-bold`}>
                  Dialectical Behavior Therapy Diary Card
                </td>
                <td className={`${cell} w-[30%]`}>
                  <strong>Name:</strong> {settings.name}
                </td>
                <td className={`${cell} w-[18%]`}>
                  <strong>Date started:</strong> {formatDate(start, true)}
                </td>
                <td className={cell}>
                  <strong>How often did you fill this out?</strong>{' '}
                  {FREQUENCIES.map((f) => (
                    <span key={f} className="ml-2 whitespace-nowrap">
                      {f} [{frequency === f ? '✔' : ' '}]
                    </span>
                  ))}
                </td>
              </tr>
            </tbody>
          </table>

          <table className="mt-2 w-full table-fixed border-collapse text-center">
            <thead>
              <tr>
                <th className={cell} rowSpan={2}>
                  Day
                </th>
                {GROUPS.map((g) => (
                  <th key={g.title} className={cell} colSpan={g.ids.length}>
                    {g.title}
                  </th>
                ))}
              </tr>
              <tr>
                {GROUPS.flatMap((g) =>
                  g.ids.map((id) => {
                    const f = byId.get(id)!;
                    const label = f.custom
                      ? week.labels[f.custom] || ''
                      : (PRINT_HEADS[id] ?? fieldShort(f, week.labels));
                    return (
                      <th key={id} className={`${cell} font-semibold`}>
                        {label}
                      </th>
                    );
                  }),
                )}
              </tr>
            </thead>
            <tbody>
              {DAY_KEYS.map((day) => (
                <tr key={day}>
                  <th className={`${cell} text-left`}>
                    {DAY_NAMES[day].short}
                  </th>
                  {GROUPS.flatMap((g) =>
                    g.ids.map((id) => (
                      <td key={id} className={`${cell} h-6 break-words`}>
                        {printValue(byId.get(id)!, week.days[day])}
                      </td>
                    )),
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-2 grid grid-cols-3 gap-2">
            <div className={cell}>
              <strong>Used skills (0–7):</strong>
              <ol start={0} className="list-none">
                {SKILL_USE_7.map((s, n) => (
                  <li key={s}>
                    {n} = {s}
                  </li>
                ))}
              </ol>
            </div>
            <div className={cell}>
              <strong>Rating scale for emotions and urges:</strong>
              <ol className="list-none">
                {RATING_5.map((s, n) => (
                  <li key={s}>
                    {n} = {s}
                  </li>
                ))}
              </ol>
            </div>
            <div className={cell}>
              <strong>Belief I can change or regulate my:</strong>
              <p className="mt-1">
                Emotions {score(w.beliefEmotions)} · Thoughts{' '}
                {score(w.beliefThoughts)} · Actions {score(w.beliefActions)}
              </p>
              <p className="mt-2">
                <strong>Urge to quit therapy:</strong> {score(w.urgeQuit)}
              </p>
            </div>
          </div>

          <p className="mt-2 font-bold">Skills practiced each day</p>
          <div className="grid grid-cols-2 gap-2">
            {[MODULES.slice(0, 2), MODULES.slice(2)].map((mods) => (
              <table
                key={mods.join()}
                className="w-full table-fixed border-collapse"
              >
                <tbody>
                  {mods.map((m) =>
                    SKILLS.filter((s) => s.module === m).map((s, i) => (
                      <tr key={s.id}>
                        {i === 0 ? (
                          <th
                            className={`${cell} w-5 [writing-mode:vertical-rl] rotate-180 text-[9px]`}
                            rowSpan={
                              SKILLS.filter((x) => x.module === m).length
                            }
                          >
                            {MODULE_NAMES[m]}
                          </th>
                        ) : null}
                        <td className={`${cell} w-[46%]`}>
                          {s.id}. {s.name}
                          {s.hint ? ` (${s.hint})` : ''}
                        </td>
                        {DAY_KEYS.map((d) => {
                          const used = week.days[d]?.skills?.includes(s.id);
                          return (
                            <td
                              key={d}
                              className={`${cell} text-center ${used ? 'font-bold' : 'text-black/60'}`}
                            >
                              {used ? (
                                <span className="inline-block rounded-full border-[1.5px] border-black px-1">
                                  {DAY_NAMES[d].short}
                                  <span className="sr-only"> (practiced)</span>
                                </span>
                              ) : (
                                DAY_NAMES[d].short
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    )),
                  )}
                </tbody>
              </table>
            ))}
          </div>

          <table className="mt-2 w-full table-fixed border-collapse">
            <tbody>
              <tr>
                <td className={`${cell} w-1/2`}>
                  <strong>Behavior to increase:</strong> {w.increase}
                </td>
                <td className={cell} rowSpan={2}>
                  <strong>Homework:</strong> {w.homework}
                </td>
              </tr>
              <tr>
                <td className={cell}>
                  <strong>Behavior to decrease:</strong> {w.decrease}
                </td>
              </tr>
            </tbody>
          </table>
          <p className="mt-1 text-[9px] text-black/60">
            Week of {formatWeekRange(start)} · Circled days are the days each
            skill was practiced.
          </p>
        </article>
      </div>
    </div>
  );
}
