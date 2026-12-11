import { formatDate } from '@/shared/utils/dates';

type WeekBarsProps = {
  title: string;
  data: { start: string; count: number }[];
  unit: string;
};

/** One bar per week, single series. Hover or focus a bar for its exact value. */
export function WeekBars({ title, data, unit }: WeekBarsProps) {
  const max = Math.max(1, ...data.map((d) => d.count));
  return (
    <figure>
      <figcaption className="mb-2 font-bold">{title}</figcaption>
      <ul className="flex h-32 items-end gap-1.5 border-b border-line">
        {data.map((d) => (
          <li
            key={d.start}
            className="group relative flex h-full flex-1 items-end"
            tabIndex={0}
            aria-label={`Week of ${formatDate(d.start)}: ${d.count} ${unit}`}
          >
            <span
              className="w-full rounded-t-[4px] bg-chart transition-opacity duration-150 group-hover:opacity-80"
              style={{
                height: `${(d.count / max) * 100}%`,
                minHeight: d.count ? 4 : 0,
              }}
            />
            <span className="pointer-events-none absolute -top-7 left-1/2 z-10 hidden -translate-x-1/2 rounded-lg bg-ink px-2 py-1 text-xs font-bold whitespace-nowrap text-surface group-hover:block group-focus-visible:block">
              {d.count} {unit}
            </span>
          </li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        className="mt-1 flex justify-between text-[0.7rem] text-muted tabular-nums"
      >
        <span>{data[0] ? formatDate(data[0].start) : ''}</span>
        <span>{data.at(-1) ? formatDate(data.at(-1)!.start) : ''}</span>
      </div>
    </figure>
  );
}
