import { useId, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { formatDate } from '@/shared/utils/dates';
import type { Point } from '../utils/series';

type LineChartProps = {
  title: string;
  points: Point[];
  max: number;
  /** Words for each value (e.g. the 0–5 scale), used in the tooltip. */
  meanings?: readonly string[];
};

const W = 1000;
const H = 100;

/** Split into runs of consecutive recorded days so gaps stay gaps. */
function segments(points: Point[]): { i: number; v: number }[][] {
  const runs: { i: number; v: number }[][] = [];
  let run: { i: number; v: number }[] = [];
  points.forEach((p, i) => {
    if (p.value === undefined) {
      if (run.length) runs.push(run);
      run = [];
    } else run.push({ i, v: p.value });
  });
  if (run.length) runs.push(run);
  return runs;
}

/**
 * A single-series line over days. Hover or use the arrow keys to read a day.
 * Values are drawn on a fixed 0–max scale so charts can be compared.
 */
export function LineChart({ title, points, max, meanings }: LineChartProps) {
  const [active, setActive] = useState<number | null>(null);
  const tipId = useId();
  const n = points.length;
  const x = (i: number) => (n <= 1 ? W / 2 : (i / (n - 1)) * W);
  const y = (v: number) => H - (v / max) * H;
  const pct = (i: number) => (n <= 1 ? 50 : (i / (n - 1)) * 100);
  const runs = segments(points);
  const recorded = points.filter((p) => p.value !== undefined).length;

  const pick = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    setActive(Math.max(0, Math.min(n - 1, Math.round(ratio * (n - 1)))));
  };

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, Home: -n, End: n }[event.key];
    if (step === undefined) return;
    event.preventDefault();
    setActive((current) =>
      Math.max(0, Math.min(n - 1, (current ?? (step > 0 ? -1 : n)) + step)),
    );
  };

  const point = active === null ? undefined : points[active];
  const tip = point
    ? `${formatDate(point.date)}: ${
        point.value === undefined
          ? 'not filled in'
          : `${point.value}${meanings?.[point.value] ? ` (${meanings[point.value]})` : ''}`
      }`
    : '';

  return (
    <figure className="min-w-0">
      <figcaption className="mb-1 flex items-baseline justify-between gap-2">
        <span className="font-bold">{title}</span>
        <span className="text-xs text-muted tabular-nums">
          {recorded} of {n} days
        </span>
      </figcaption>
      <div className="flex gap-2">
        <div
          aria-hidden="true"
          className="flex h-24 flex-col justify-between text-[0.7rem] leading-none text-muted tabular-nums"
        >
          <span>{max}</span>
          <span>0</span>
        </div>
        <div
          tabIndex={0}
          role="group"
          aria-label={`${title}, ${recorded} ${recorded === 1 ? 'day' : 'days'} recorded. Use left and right arrow keys to read each day.`}
          aria-describedby={tipId}
          onPointerMove={pick}
          onPointerDown={pick}
          onPointerLeave={() => setActive(null)}
          onKeyDown={onKey}
          onBlur={() => setActive(null)}
          className="relative h-24 flex-1 touch-pan-y rounded-md"
        >
          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            {[0, max / 2, max].map((v) => (
              <line
                key={v}
                x1={0}
                x2={W}
                y1={y(v)}
                y2={y(v)}
                stroke="var(--line)"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {runs
              .filter((r) => r.length > 1)
              .map((run) => (
                <polyline
                  key={run[0]!.i}
                  points={run
                    .map((p) => `${x(p.i).toFixed(1)},${y(p.v).toFixed(1)}`)
                    .join(' ')}
                  fill="none"
                  stroke="var(--chart)"
                  strokeWidth={2}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
          </svg>
          {runs
            .filter((r) => r.length === 1)
            .map(([p]) => (
              <span
                key={p!.i}
                aria-hidden="true"
                className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-chart ring-2 ring-surface"
                style={{
                  left: `${pct(p!.i)}%`,
                  top: `${(y(p!.v) / H) * 100}%`,
                }}
              />
            ))}
          {active !== null ? (
            <>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-px bg-muted/50"
                style={{ left: `${pct(active)}%` }}
              />
              {point?.value !== undefined ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-chart ring-2 ring-surface"
                  style={{
                    left: `${pct(active)}%`,
                    top: `${(y(point.value) / H) * 100}%`,
                  }}
                />
              ) : null}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-8 z-10 -translate-x-1/2 rounded-lg bg-ink px-2 py-1 text-xs font-bold whitespace-nowrap text-surface shadow-card"
                style={{
                  left: `clamp(3.5rem, ${pct(active)}%, calc(100% - 3.5rem))`,
                }}
              >
                {tip}
              </span>
            </>
          ) : null}
        </div>
      </div>
      {n > 1 ? (
        <div
          aria-hidden="true"
          className="mt-1 ml-5 flex justify-between pl-2 text-[0.7rem] text-muted tabular-nums"
        >
          <span>{formatDate(points[0]!.date)}</span>
          <span>{formatDate(points[n - 1]!.date)}</span>
        </div>
      ) : null}
      <p id={tipId} className="sr-only" aria-live="polite">
        {tip}
      </p>
    </figure>
  );
}
