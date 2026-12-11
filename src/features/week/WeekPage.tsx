import { useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router';
import { DAY_NAMES, type DayKey, type FieldDef } from '@/shared/constants/card';
import { FieldEditor } from '@/shared/components/diary/FieldEditor';
import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';
import { Icon } from '@/shared/components/ui/Icon';
import { Sheet } from '@/shared/components/ui/Sheet';
import { useSettings, useWeek } from '@/shared/hooks/useDiary';
import { IsoDateSchema } from '@/shared/types/diary';
import {
  fieldLabel,
  visibleFields,
  visibleSkills,
} from '@/shared/utils/cardView';
import {
  addDays,
  dateOfDay,
  formatDate,
  formatWeekRange,
  toIsoDate,
  weekStartOf,
} from '@/shared/utils/dates';
import { diaryStore } from '@/shared/utils/diaryStore';
import { LabelsForm } from './components/LabelsForm';
import { SkillsGrid } from './components/SkillsGrid';
import { WeekGrid } from './components/WeekGrid';
import { WeeklyForm } from './components/WeeklyForm';

type WeekPageProps = {
  /** Backup, print and clear actions, supplied by the app. */
  renderActions?: (start: string) => ReactNode;
};

type Editing = { field: FieldDef; day: DayKey } | null;

function useWeekStart(): string {
  const { start } = useParams();
  const parsed = IsoDateSchema.safeParse(start);
  return weekStartOf(parsed.success ? parsed.data : toIsoDate(new Date()));
}

export function WeekPage({ renderActions }: WeekPageProps) {
  const start = useWeekStart();
  const week = useWeek(start);
  const settings = useSettings();
  const [editing, setEditing] = useState<Editing>(null);
  const [allSkills, setAllSkills] = useState(false);

  const fields = visibleFields(settings, week.labels);
  const skills = visibleSkills(settings);
  const usedIds = new Set(
    Object.values(week.days).flatMap((d) => d?.skills ?? []),
  );
  const shownSkills = allSkills
    ? skills
    : skills.filter((s) => usedIds.has(s.id));

  const toggleSkill = (id: number, day: DayKey) => {
    const current = week.days[day]?.skills ?? [];
    const next = current.includes(id)
      ? current.filter((s) => s !== id)
      : [...current, id].sort((a, b) => a - b);
    diaryStore.updateDay(start, day, { skills: next });
  };

  const editingDate = editing ? dateOfDay(start, editing.day) : '';

  return (
    <>
      <header className="mb-4 flex items-center justify-between gap-2">
        <Link
          to={`/week/${addDays(start, -7)}`}
          aria-label="Previous week"
          className="grid size-11 place-items-center rounded-full text-muted hover:bg-sunken hover:text-ink"
        >
          <Icon name="chevronLeft" />
        </Link>
        <div className="text-center">
          <p className="text-sm font-semibold text-muted">Week of</p>
          <h1 className="text-2xl font-extrabold tabular-nums">
            {formatWeekRange(start)}
          </h1>
        </div>
        <Link
          to={`/week/${addDays(start, 7)}`}
          aria-label="Next week"
          className="grid size-11 place-items-center rounded-full text-muted hover:bg-sunken hover:text-ink"
        >
          <Icon name="chevronRight" />
        </Link>
      </header>

      <div className="space-y-4">
        <Card className="px-2 sm:px-5">
          <WeekGrid
            week={week}
            fields={fields}
            onEdit={(field, day) => setEditing({ field, day })}
          />
          <p className="mt-3 px-2 text-sm text-muted sm:px-0">
            Ratings are 0 (not at all) to 5 (extremely strong). Skill use is 0
            to 7.
          </p>
        </Card>

        <Card
          className="px-2 sm:px-5"
          title="Skills practiced"
          action={
            skills.length > 0 ? (
              <Button
                variant="ghost"
                className="-mr-2 min-h-11 px-3 text-sm text-accent-text"
                aria-pressed={allSkills}
                onClick={() => setAllSkills((v) => !v)}
              >
                {allSkills ? 'Show used only' : `Show all ${skills.length}`}
              </Button>
            ) : null
          }
        >
          {shownSkills.length > 0 ? (
            <SkillsGrid
              week={week}
              skills={shownSkills}
              onToggle={toggleSkill}
            />
          ) : (
            <p className="text-muted">
              No skills marked this week yet. Mark them on each day, or show all
              skills to fill them in here.
            </p>
          )}
        </Card>

        <WeeklyForm week={week} />
        <LabelsForm week={week} />
        {renderActions?.(start)}
      </div>

      <Sheet
        open={editing !== null}
        onClose={() => setEditing(null)}
        title={
          editing
            ? `${DAY_NAMES[editing.day].long}, ${formatDate(editingDate)}`
            : ''
        }
      >
        {editing ? (
          <div className="space-y-5">
            <FieldEditor
              field={editing.field}
              label={fieldLabel(editing.field, week.labels)}
              day={week.days[editing.day]}
              onChange={(patch) =>
                diaryStore.updateDay(start, editing.day, patch)
              }
              contextKey={`${start}-${editing.day}-${editing.field.id}`}
            />
            <div className="flex gap-3">
              <Link
                to={
                  editingDate === toIsoDate(new Date())
                    ? '/'
                    : `/day/${editingDate}`
                }
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-sunken font-bold hover:bg-sunken-hover"
              >
                Open the whole day
              </Link>
              <Button
                variant="primary"
                className="flex-1"
                onClick={() => setEditing(null)}
              >
                Done
              </Button>
            </div>
          </div>
        ) : null}
      </Sheet>
    </>
  );
}
