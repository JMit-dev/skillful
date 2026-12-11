import { Link } from 'react-router';
import { DAY_KEYS, DAY_NAMES } from '@/shared/constants/card';
import { Icon } from '@/shared/components/ui/Icon';
import type { Week } from '@/shared/types/diary';
import {
  addDays,
  dateOfDay,
  formatWeekRange,
  fromIsoDate,
  toIsoDate,
} from '@/shared/utils/dates';
import { isEmptyDay } from '@/shared/utils/diaryStore';
import { cn } from '@/shared/utils/cn';

type DayStripProps = {
  week: Week;
  selected: string;
};

export function DayStrip({ week, selected }: DayStripProps) {
  const today = toIsoDate(new Date());
  const prevWeek = addDays(week.start, -7);
  const nextWeek = addDays(week.start, 7);
  return (
    <nav aria-label="Choose a day" className="mb-4">
      <div className="mb-2 flex items-center justify-between">
        <Link
          to={`/day/${prevWeek}`}
          aria-label="Previous week"
          className="grid size-11 place-items-center rounded-full text-muted hover:bg-sunken hover:text-ink"
        >
          <Icon name="chevronLeft" />
        </Link>
        <p className="font-bold tabular-nums">
          Week of {formatWeekRange(week.start)}
        </p>
        <Link
          to={`/day/${nextWeek}`}
          aria-label="Next week"
          className="grid size-11 place-items-center rounded-full text-muted hover:bg-sunken hover:text-ink"
        >
          <Icon name="chevronRight" />
        </Link>
      </div>
      <ul className="grid grid-cols-7 gap-1.5">
        {DAY_KEYS.map((day) => {
          const date = dateOfDay(week.start, day);
          const isSelected = date === selected;
          const filled = !isEmptyDay(week.days[day]);
          const isToday = date === today;
          return (
            <li key={day}>
              <Link
                to={date === today ? '/' : `/day/${date}`}
                aria-current={isSelected ? 'date' : undefined}
                aria-label={`${DAY_NAMES[day].long} ${fromIsoDate(date).getDate()}${filled ? ', filled in' : ''}${isToday ? ', today' : ''}`}
                className={cn(
                  'relative flex h-16 flex-col items-center justify-center rounded-2xl text-xs font-semibold transition-colors duration-150',
                  isSelected
                    ? 'bg-accent text-accent-ink shadow-card'
                    : 'bg-surface text-muted shadow-card hover:bg-sunken',
                )}
              >
                <span>{DAY_NAMES[day].short}</span>
                <span
                  className={cn(
                    'text-lg font-extrabold tabular-nums',
                    isSelected ? 'text-accent-ink' : 'text-ink',
                  )}
                >
                  {fromIsoDate(date).getDate()}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute bottom-1.5 size-1.5 rounded-full',
                    filled
                      ? isSelected
                        ? 'bg-accent-ink'
                        : 'bg-accent'
                      : 'bg-transparent',
                    isToday && !filled && !isSelected && 'ring-1 ring-muted',
                  )}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
