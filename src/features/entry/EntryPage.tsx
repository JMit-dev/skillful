import { useParams } from 'react-router';
import {
  DAY_NAMES,
  FIELD_GROUP_LABELS,
  type FieldDef,
  type FieldGroup,
} from '@/shared/constants/card';
import { Card } from '@/shared/components/ui/Card';
import { FieldEditor } from '@/shared/components/diary/FieldEditor';
import { useSettings, useWeek } from '@/shared/hooks/useDiary';
import { IsoDateSchema, type DayEntry } from '@/shared/types/diary';
import {
  fieldLabel,
  visibleFields,
  visibleSkills,
} from '@/shared/utils/cardView';
import {
  dayKeyOf,
  formatDate,
  toIsoDate,
  weekStartOf,
} from '@/shared/utils/dates';
import { diaryStore } from '@/shared/utils/diaryStore';
import { DayFooter } from './components/DayFooter';
import { DayStrip } from './components/DayStrip';
import { PrivacyNote } from './components/PrivacyNote';
import { RatingGuide } from './components/RatingGuide';
import { SectionNav } from './components/SectionNav';
import { SkillChips } from './components/SkillChips';

/** Cards on the day form, in paper-card order. Meds and sleep share one card. */
const SECTIONS: {
  id: string;
  title: string;
  short: string;
  groups: FieldGroup[];
}[] = [
  {
    id: 'urges',
    title: FIELD_GROUP_LABELS.urges,
    short: 'Urges',
    groups: ['urges'],
  },
  {
    id: 'actions',
    title: FIELD_GROUP_LABELS.actions,
    short: 'Actions',
    groups: ['actions'],
  },
  {
    id: 'drugs',
    title: FIELD_GROUP_LABELS.drugs,
    short: 'Alcohol & drugs',
    groups: ['drugs'],
  },
  {
    id: 'meds',
    title: 'Medication and sleep',
    short: 'Meds & sleep',
    groups: ['meds', 'sleep'],
  },
  {
    id: 'emotions',
    title: FIELD_GROUP_LABELS.emotions,
    short: 'Emotions',
    groups: ['emotions'],
  },
  {
    id: 'skills',
    title: FIELD_GROUP_LABELS.skills,
    short: 'Skills',
    groups: ['skills'],
  },
];

function useSelectedDate(): string {
  const { date } = useParams();
  const parsed = IsoDateSchema.safeParse(date);
  return parsed.success ? parsed.data : toIsoDate(new Date());
}

export function EntryPage() {
  const date = useSelectedDate();
  const start = weekStartOf(date);
  const dayKey = dayKeyOf(date);
  const week = useWeek(start);
  const settings = useSettings();
  const day = week.days[dayKey];
  const fields = visibleFields(settings, week.labels);
  const skills = visibleSkills(settings);
  const isToday = date === toIsoDate(new Date());

  const update = (patch: Partial<DayEntry>) =>
    diaryStore.updateDay(start, dayKey, patch);

  const toggleSkill = (id: number) => {
    const current = day?.skills ?? [];
    const next = current.includes(id)
      ? current.filter((s) => s !== id)
      : [...current, id].sort((a, b) => a - b);
    update({ skills: next });
  };

  const shownSections = SECTIONS.filter(
    (section) =>
      fields.some((f) => section.groups.includes(f.group)) ||
      (section.id === 'skills' && skills.length > 0),
  );
  const sectionLinks = shownSections.map((section) => ({
    id: section.id,
    label: section.short,
    done:
      fields.some(
        (f) =>
          section.groups.includes(f.group) &&
          day?.[f.id as keyof DayEntry] !== undefined,
      ) ||
      (section.id === 'skills' && (day?.skills?.length ?? 0) > 0),
  }));

  const contextKey = `${start}-${dayKey}`;
  const renderField = (field: FieldDef) => (
    <FieldEditor
      key={field.id}
      field={field}
      label={fieldLabel(field, week.labels)}
      day={day}
      onChange={update}
      contextKey={contextKey}
    />
  );

  return (
    <>
      <header className="mb-4">
        <h1 className="text-[1.75rem] leading-tight font-extrabold">
          How was {DAY_NAMES[dayKey].long}?
        </h1>
        <p className="text-muted">
          {isToday ? 'Today, ' : ''}
          {formatDate(date, true)}
        </p>
      </header>

      {settings.seenIntro ? null : <PrivacyNote />}
      <DayStrip week={week} selected={date} />
      <RatingGuide />
      <SectionNav sections={sectionLinks} />

      <div className="space-y-4">
        {SECTIONS.map((section) => {
          const sectionFields = fields.filter((f) =>
            section.groups.includes(f.group),
          );
          const showSkills = section.id === 'skills' && skills.length > 0;
          if (sectionFields.length === 0 && !showSkills) return null;
          const timeFields = sectionFields.filter((f) => f.kind === 'time');
          const otherFields = sectionFields.filter((f) => f.kind !== 'time');
          return (
            <Card key={section.id} id={section.id} title={section.title}>
              <div className="space-y-5">
                {otherFields.map(renderField)}
                {timeFields.length > 0 ? (
                  <div className="grid grid-cols-2 gap-3">
                    {timeFields.map(renderField)}
                  </div>
                ) : null}
                {showSkills ? (
                  <div>
                    <p className="mb-2 font-bold">Skills I practiced</p>
                    <SkillChips
                      skills={skills}
                      selected={day?.skills ?? []}
                      onToggle={toggleSkill}
                    />
                  </div>
                ) : null}
              </div>
            </Card>
          );
        })}
      </div>

      <DayFooter week={week} date={date} />
    </>
  );
}
