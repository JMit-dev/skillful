import { DAY_KEYS, DAY_NAMES } from '@/shared/constants/card';
import { dateOfDay, fromIsoDate, toIsoDate } from '@/shared/utils/dates';
import { cn } from '@/shared/utils/cn';

export function GridHead({ start, label }: { start: string; label: string }) {
  const today = toIsoDate(new Date());
  return (
    <thead>
      <tr>
        <th
          scope="col"
          className="w-[28%] pb-2 text-left text-sm font-bold text-muted sm:w-[30%]"
        >
          {label}
        </th>
        {DAY_KEYS.map((day) => {
          const date = dateOfDay(start, day);
          return (
            <th
              key={day}
              scope="col"
              abbr={DAY_NAMES[day].long}
              className={cn(
                'pb-2 text-center text-xs font-bold',
                date === today ? 'text-accent-text' : 'text-muted',
              )}
            >
              <span className="block">{DAY_NAMES[day].short.slice(0, 2)}</span>
              <span className="block text-sm tabular-nums text-ink">
                {fromIsoDate(date).getDate()}
              </span>
            </th>
          );
        })}
      </tr>
    </thead>
  );
}
