import {
  DAY_KEYS,
  FIELDS,
  SKILLS,
  type FieldDef,
  type Skill,
} from '@/shared/constants/card';
import type { CustomLabels, Settings, Week } from '@/shared/types/diary';
import { isEmptyDay } from './diaryStore';

/** The label a field shows this week (custom fields use the week's own names). */
export function fieldLabel(field: FieldDef, labels: CustomLabels): string {
  return field.custom ? labels[field.custom] || field.label : field.label;
}

export function fieldShort(field: FieldDef, labels: CustomLabels): string {
  return field.custom ? labels[field.custom] || field.short : field.short;
}

/** Fields shown for a week: not hidden in settings, and custom ones only once named. */
export function visibleFields(
  settings: Settings,
  labels: CustomLabels,
): FieldDef[] {
  const hidden = new Set(settings.hiddenFields);
  return FIELDS.filter(
    (f) => !hidden.has(f.id) && (!f.custom || labels[f.custom].trim() !== ''),
  );
}

export function visibleSkills(settings: Settings): Skill[] {
  const hidden = new Set(settings.hiddenSkills);
  return SKILLS.filter((s) => !hidden.has(s.id));
}

export function filledDayCount(week: Week): number {
  return DAY_KEYS.filter((d) => !isEmptyDay(week.days[d])).length;
}

/** Matches the paper card's "How often did you fill this out?" boxes. */
export function frequencyLabel(count: number): string {
  if (count >= 7) return 'Daily';
  if (count >= 4) return '4–6 times';
  if (count >= 2) return '2–3 times';
  if (count === 1) return 'Once';
  return 'Not yet';
}
