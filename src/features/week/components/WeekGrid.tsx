import { Fragment } from 'react';
import {
  DAY_KEYS,
  DAY_NAMES,
  FIELD_GROUP_LABELS,
  type DayKey,
  type FieldDef,
  type FieldGroup,
} from '@/shared/constants/card';
import { Icon } from '@/shared/components/ui/Icon';
import type { Week } from '@/shared/types/diary';
import { fieldShort } from '@/shared/utils/cardView';
import { formatWeekRange } from '@/shared/utils/dates';
import { cn } from '@/shared/utils/cn';
import { cellText } from '../utils/cellText';
import { GridHead } from './GridHead';

type WeekGridProps = {
  week: Week;
  fields: FieldDef[];
  onEdit: (field: FieldDef, day: DayKey) => void;
};

const GROUP_ORDER: FieldGroup[] = [
  'urges',
  'actions',
  'drugs',
  'meds',
  'sleep',
  'emotions',
  'skills',
];

function cellStyle(field: FieldDef, value: unknown) {
  if (typeof value !== 'number') return undefined;
  const max = field.kind === 'rating7' ? 7 : 5;
  const pct = Math.round((value / max) * 55);
  return {
    backgroundColor: `color-mix(in oklab, var(--accent) ${pct}%, var(--sunken))`,
  };
}

export function WeekGrid({ week, fields, onEdit }: WeekGridProps) {
  return (
    <table className="w-full table-fixed border-separate border-spacing-[3px]">
      <caption className="sr-only">
        Diary card for the week of {formatWeekRange(week.start)}. Select a cell
        to change it.
      </caption>
      <GridHead start={week.start} label="Day by day" />
      <tbody>
        {GROUP_ORDER.map((group) => {
          const rows = fields.filter((f) => f.group === group);
          if (rows.length === 0) return null;
          return (
            <Fragment key={group}>
              <tr>
                <th
                  scope="colgroup"
                  colSpan={8}
                  className="pt-3 pb-1 text-left text-xs font-extrabold tracking-wide text-muted uppercase"
                >
                  {FIELD_GROUP_LABELS[group]}
                </th>
              </tr>
              {rows.map((field) => {
                const label = fieldShort(field, week.labels);
                return (
                  <tr key={field.id}>
                    <th
                      scope="row"
                      className="pr-1 text-left text-xs leading-tight font-semibold hyphens-auto min-[360px]:text-sm"
                    >
                      {label}
                    </th>
                    {DAY_KEYS.map((day) => {
                      const entry = week.days[day];
                      const value = entry?.[field.id as keyof typeof entry];
                      const text = cellText(field, entry);
                      return (
                        <td key={day} className="p-0">
                          <button
                            type="button"
                            onClick={() => onEdit(field, day)}
                            aria-label={`${label}, ${DAY_NAMES[day].long}: ${text.spoken}. Edit`}
                            style={cellStyle(field, value)}
                            className={cn(
                              'grid h-11 w-full min-w-6 place-items-center rounded-lg bg-sunken text-sm font-extrabold tabular-nums transition-[filter] duration-150 hover:brightness-95',
                              field.kind === 'time' &&
                                'text-[0.6rem] leading-none font-bold tracking-tight min-[360px]:text-[0.68rem]',
                            )}
                          >
                            {field.kind === 'check' && value ? (
                              <Icon name="check" size={18} />
                            ) : (
                              <span
                                className="truncate px-0.5"
                                aria-hidden="true"
                              >
                                {text.short}
                                {text.sub ? (
                                  <span className="block text-[0.62rem] font-semibold opacity-75">
                                    {text.sub}
                                  </span>
                                ) : null}
                              </span>
                            )}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </Fragment>
          );
        })}
      </tbody>
    </table>
  );
}
