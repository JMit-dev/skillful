import { Link } from 'react-router';
import { Icon } from '@/shared/components/ui/Icon';
import type { Week } from '@/shared/types/diary';
import { addDays, toIsoDate } from '@/shared/utils/dates';

const savedTime = new Intl.DateTimeFormat(undefined, {
  weekday: 'short',
  hour: 'numeric',
  minute: '2-digit',
});

type DayFooterProps = { week: Week; date: string };

export function DayFooter({ week, date }: DayFooterProps) {
  const today = toIsoDate(new Date());
  const prev = addDays(date, -1);
  const next = addDays(date, 1);
  const linkFor = (d: string) => (d === today ? '/' : `/day/${d}`);
  return (
    <div className="mt-6 space-y-4">
      <p
        className="flex items-center justify-center gap-1.5 text-sm text-muted"
        aria-live="polite"
      >
        {week.updatedAt > 0 ? (
          <>
            <Icon name="check" size={16} className="text-ok" />
            Saved on this device · {savedTime.format(week.updatedAt)}
          </>
        ) : (
          'Answers save on this device as you tap.'
        )}
      </p>
      <div className="flex gap-3">
        <Link
          to={linkFor(prev)}
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-1 rounded-full bg-surface font-bold shadow-card hover:bg-sunken"
        >
          <Icon name="chevronLeft" size={20} />
          Previous day
        </Link>
        <Link
          to={linkFor(next)}
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-1 rounded-full bg-surface font-bold shadow-card hover:bg-sunken"
        >
          Next day
          <Icon name="chevronRight" size={20} />
        </Link>
      </div>
      <Link
        to={`/week/${week.start}#weekly`}
        className="flex min-h-14 items-center justify-between rounded-card bg-accent-soft px-5 font-bold text-accent-text hover:brightness-[0.97]"
      >
        This week’s questions
        <Icon name="chevronRight" size={20} />
      </Link>
    </div>
  );
}
