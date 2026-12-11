import { Link, useSearchParams } from 'react-router';
import {
  FIELDS,
  RATING_5,
  SKILLS,
  SKILL_USE_7,
  type FieldDef,
} from '@/shared/constants/card';
import { Card } from '@/shared/components/ui/Card';
import { Icon } from '@/shared/components/ui/Icon';
import { useDiary } from '@/shared/hooks/useDiary';
import type { Week } from '@/shared/types/diary';
import {
  fieldLabel,
  filledDayCount,
  frequencyLabel,
} from '@/shared/utils/cardView';
import { formatWeekRange, toIsoDate } from '@/shared/utils/dates';
import { cn } from '@/shared/utils/cn';
import { LineChart } from './components/LineChart';
import { WeekBars } from './components/WeekBars';
import {
  average,
  dailySeries,
  recentWeekStarts,
  skillMarksPerWeek,
  topSkills,
  type NumericKey,
} from './utils/series';

const RANGES = [4, 8, 12] as const;
const VIEWS = [
  { id: 'emotions', label: 'Emotions' },
  { id: 'urges', label: 'Urges' },
  { id: 'skills', label: 'Skills' },
] as const;
type ViewId = (typeof VIEWS)[number]['id'];

const URGE_IDS = [
  'urgeSi',
  'urgeSelfHarm',
  'urgeCustom1',
  'urgeCustom2',
  'drugUrge',
];

function SegmentedLinks<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex rounded-full bg-sunken p-1"
    >
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={o.id === value}
          onClick={() => onChange(o.id)}
          className={cn(
            'min-h-10 flex-1 rounded-full px-3 text-sm font-bold whitespace-nowrap transition-colors duration-150',
            o.id === value
              ? 'bg-surface text-ink shadow-card'
              : 'text-muted hover:text-ink',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function latestLabels(weeks: Record<string, Week>) {
  const starts = Object.keys(weeks).sort();
  return weeks[starts.at(-1) ?? '']?.labels;
}

export function HistoryPage() {
  const { weeks } = useDiary();
  const [params, setParams] = useSearchParams();
  const range = RANGES.find((r) => String(r) === params.get('weeks')) ?? 4;
  const view: ViewId =
    VIEWS.find((v) => v.id === params.get('view'))?.id ?? 'emotions';
  const starts = recentWeekStarts(range, toIsoDate(new Date()));
  const labels = latestLabels(weeks as Record<string, Week>) ?? {
    urge1: '',
    urge2: '',
    action1: '',
    action2: '',
  };

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    next.set(key, value);
    setParams(next, { replace: true });
  };

  const pastWeeks = Object.values(weeks).sort((a, b) =>
    b.start.localeCompare(a.start),
  );
  const hasData = pastWeeks.length > 0;

  const chartFields: FieldDef[] =
    view === 'emotions'
      ? FIELDS.filter((f) => f.group === 'emotions')
      : view === 'urges'
        ? FIELDS.filter(
            (f) =>
              URGE_IDS.includes(f.id) && (!f.custom || labels[f.custom] !== ''),
          )
        : FIELDS.filter((f) => f.id === 'skillUse');

  const series = chartFields.map((f) => ({
    field: f,
    title: f.id === 'skillUse' ? 'Skill use (0–7)' : fieldLabel(f, labels),
    points: dailySeries(weeks, starts, f.id as NumericKey),
  }));

  const ranked = view === 'skills' ? topSkills(weeks, starts).slice(0, 8) : [];
  const topMax = ranked[0]?.days ?? 1;

  return (
    <>
      <header className="mb-4">
        <h1 className="text-[1.75rem] leading-tight font-extrabold">History</h1>
        <p className="text-muted">How your weeks have gone, at a glance.</p>
      </header>

      {!hasData ? (
        <Card>
          <p className="font-bold">Nothing to show yet.</p>
          <p className="mt-1 text-muted">
            Fill out a few days and your charts and past weeks will appear here.
          </p>
          <Link
            to="/"
            className="mt-4 inline-flex min-h-11 items-center rounded-full bg-accent px-5 font-bold text-accent-ink hover:bg-accent-hover"
          >
            Fill out today
          </Link>
        </Card>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row">
            <SegmentedLinks
              label="What to show"
              options={VIEWS}
              value={view}
              onChange={(v) => set('view', v)}
            />
            <SegmentedLinks
              label="Time range"
              options={RANGES.map((r) => ({ id: r, label: `${r} weeks` }))}
              value={range}
              onChange={(r) => set('weeks', String(r))}
            />
          </div>

          <Card>
            <div className="grid gap-x-6 gap-y-8 pt-3 sm:grid-cols-2">
              {series.map((s) => (
                <LineChart
                  key={s.field.id}
                  title={s.title}
                  points={s.points}
                  max={s.field.kind === 'rating7' ? 7 : 5}
                  meanings={s.field.kind === 'rating7' ? SKILL_USE_7 : RATING_5}
                />
              ))}
              {view === 'skills' ? (
                <WeekBars
                  title="Skills practiced per week"
                  data={skillMarksPerWeek(weeks, starts)}
                  unit="skill marks"
                />
              ) : null}
            </div>

            <details className="group mt-6">
              <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1 rounded-full font-bold text-accent-text [&::-webkit-details-marker]:hidden">
                Show as a table
                <Icon
                  name="chevronDown"
                  size={18}
                  className="transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="relative mt-2 overflow-x-auto">
                <table className="w-full text-sm tabular-nums">
                  <caption className="sr-only">Weekly averages</caption>
                  <thead>
                    <tr className="text-left text-muted">
                      <th scope="col" className="py-2 pr-3 font-bold">
                        Week of
                      </th>
                      {series.map((s) => (
                        <th
                          key={s.field.id}
                          scope="col"
                          className="py-2 pr-3 font-bold"
                        >
                          {s.title}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {starts.map((start, w) => (
                      <tr key={start}>
                        <th
                          scope="row"
                          className="py-2 pr-3 text-left font-semibold whitespace-nowrap"
                        >
                          {formatWeekRange(start)}
                        </th>
                        {series.map((s) => {
                          const avg = average(s.points.slice(w * 7, w * 7 + 7));
                          return (
                            <td key={s.field.id} className="py-2 pr-3">
                              {avg === undefined ? '–' : avg.toFixed(1)}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-2 text-xs text-muted">
                  Averages of the days filled in.
                </p>
              </div>
            </details>
          </Card>

          {view === 'skills' && ranked.length > 0 ? (
            <Card
              title="Most practiced"
              description={`Over the last ${range} weeks.`}
            >
              <ol className="space-y-2.5">
                {ranked.map(({ id, days }) => {
                  const skill = SKILLS.find((s) => s.id === id)!;
                  return (
                    <li key={id}>
                      <div className="mb-1 flex justify-between gap-3 text-sm">
                        <span className="font-semibold">
                          <span className="mr-1 text-muted tabular-nums">
                            {id}
                          </span>
                          {skill.name}
                        </span>
                        <span className="tabular-nums text-muted">
                          {days} {days === 1 ? 'day' : 'days'}
                        </span>
                      </div>
                      <div
                        className="h-2 rounded-full bg-sunken"
                        aria-hidden="true"
                      >
                        <div
                          className="h-2 rounded-full bg-chart"
                          style={{ width: `${(days / topMax) * 100}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ol>
            </Card>
          ) : null}

          <Card title="Past weeks">
            <ul className="-mx-2 divide-y divide-line">
              {pastWeeks.map((week) => {
                const filled = filledDayCount(week);
                return (
                  <li key={week.start}>
                    <Link
                      to={`/week/${week.start}`}
                      className="flex min-h-14 items-center justify-between gap-3 rounded-xl px-2 hover:bg-sunken"
                    >
                      <span>
                        <span className="block font-bold tabular-nums">
                          {formatWeekRange(week.start)}
                        </span>
                        <span className="text-sm text-muted tabular-nums">
                          {filled} of 7 days · {frequencyLabel(filled)}
                        </span>
                      </span>
                      <Icon
                        name="chevronRight"
                        size={20}
                        className="text-muted"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Card>
        </div>
      )}
    </>
  );
}
