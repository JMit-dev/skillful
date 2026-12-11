import { Fragment } from 'react';
import {
  DAY_KEYS,
  DAY_NAMES,
  MODULES,
  MODULE_NAMES,
  type DayKey,
  type Skill,
} from '@/shared/constants/card';
import type { Week } from '@/shared/types/diary';
import { cn } from '@/shared/utils/cn';
import { GridHead } from './GridHead';

type SkillsGridProps = {
  week: Week;
  skills: Skill[];
  onToggle: (skill: number, day: DayKey) => void;
};

export function SkillsGrid({ week, skills, onToggle }: SkillsGridProps) {
  return (
    <table className="w-full table-fixed border-separate border-spacing-[3px]">
      <caption className="sr-only">
        Skills practiced each day. Select a cell to mark or unmark a skill.
      </caption>
      <GridHead start={week.start} label="Skill" />
      <tbody>
        {MODULES.map((module) => {
          const rows = skills.filter((s) => s.module === module);
          if (rows.length === 0) return null;
          return (
            <Fragment key={module}>
              <tr>
                <th
                  scope="colgroup"
                  colSpan={8}
                  className="pt-3 pb-1 text-left text-xs font-extrabold tracking-wide text-muted uppercase"
                >
                  {MODULE_NAMES[module]}
                </th>
              </tr>
              {rows.map((skill) => (
                <tr key={skill.id}>
                  <th
                    scope="row"
                    className="pr-1 text-left text-xs leading-tight font-semibold hyphens-auto min-[360px]:text-sm"
                  >
                    <span className="mr-1 text-xs text-muted tabular-nums">
                      {skill.id}
                    </span>
                    {skill.name}
                  </th>
                  {DAY_KEYS.map((day) => {
                    const used =
                      week.days[day]?.skills?.includes(skill.id) ?? false;
                    return (
                      <td key={day} className="p-0">
                        <button
                          type="button"
                          aria-pressed={used}
                          aria-label={`${skill.name}, ${DAY_NAMES[day].long}`}
                          onClick={() => onToggle(skill.id, day)}
                          className={cn(
                            'grid h-11 w-full place-items-center rounded-lg transition-colors duration-150',
                            used
                              ? 'bg-accent'
                              : 'bg-sunken hover:bg-sunken-hover',
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              'size-2.5 rounded-full',
                              used ? 'bg-accent-ink' : 'bg-transparent',
                            )}
                          />
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </Fragment>
          );
        })}
      </tbody>
    </table>
  );
}
