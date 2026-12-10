// Reads a backup file. Accepts Skillful's own format and the backup files
// saved by the group's diary card site ("Save a copy to this phone").
import { z } from 'zod';
import { DAY_KEYS } from '@/shared/constants/card';
import {
  DayEntrySchema,
  EMPTY_LABELS,
  ExportFileSchema,
  WeekSchema,
  WeeklyEntrySchema,
  type CustomLabels,
  type DayEntry,
  type Settings,
  type Week,
  type WeeklyEntry,
} from '@/shared/types/diary';
import { weekStartOf } from '@/shared/utils/dates';

export type ImportResult =
  | {
      ok: true;
      source: 'skillful' | 'group-site';
      weeks: Week[];
      settings?: Settings;
      /** Values that couldn't be read and were left out. */
      skipped: number;
    }
  | { ok: false; error: string };

const MAX_FILE_BYTES = 5_000_000;

// --- Group site format -------------------------------------------------------

const GroupDaySchema = z.record(z.string(), z.unknown());
const GroupWeekSchema = z.object({
  days: z.record(z.string(), GroupDaySchema).optional(),
  week: z.record(z.string(), z.unknown()).optional(),
});
const GroupSettingsSchema = z.object({
  urges: z.array(z.string()).optional(),
  actions: z.array(z.string()).optional(),
});
const GroupFileSchema = z.object({
  kind: z.literal('dbt-diary-card'),
  data: z.record(z.string(), z.unknown()),
});

const GROUP_WEEK_KEY = /^dbtm-diary:(\d{4}-\d{2}-\d{2})$/;
const GROUP_SETTINGS_KEY = 'dbtm-diary-settings';

/** Group site day key -> Skillful day field. */
const GROUP_DAY_FIELDS: Record<string, keyof DayEntry> = {
  si: 'urgeSi',
  selfharm: 'urgeSelfHarm',
  urge0: 'urgeCustom1',
  urge1: 'urgeCustom2',
  act_selfharm: 'actSelfHarm',
  act0: 'actCustom1',
  act1: 'actCustom2',
  drug_urge: 'drugUrge',
  drug_amt: 'drugAmount',
  meds: 'meds',
  sleep: 'sleptAt',
  wake: 'wokeAt',
  misery: 'misery',
  sadness: 'sadness',
  fear: 'fear',
  shame: 'shame',
  anger: 'anger',
  joy: 'joy',
  love: 'love',
  skilluse: 'skillUse',
  skills: 'skills',
};

const GROUP_WEEK_FIELDS: Record<string, keyof WeeklyEntry> = {
  w_emotions: 'beliefEmotions',
  w_thoughts: 'beliefThoughts',
  w_actions: 'beliefActions',
  w_quit: 'urgeQuit',
  increase: 'increase',
  decrease: 'decrease',
  homework: 'homework',
};

function normalizeMeds(value: unknown): unknown {
  if (value === 'yes' || value === 'no') return value;
  if (typeof value === 'string' && value) return 'not-taking';
  return value;
}

/** Validate field by field so one bad value doesn't throw away a whole day. */
function pickValid<S extends z.ZodObject>(
  schema: S,
  raw: Record<string, unknown>,
  counter: { skipped: number },
): z.infer<S> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (value === undefined || value === null || value === '') continue;
    const field = schema.shape[key] as z.ZodType | undefined;
    if (!field) {
      counter.skipped++;
      continue;
    }
    const parsed = field.safeParse(value);
    if (parsed.success) out[key] = parsed.data;
    else counter.skipped++;
  }
  return out as z.infer<S>;
}

function fromGroupSite(data: Record<string, unknown>): ImportResult {
  const counter = { skipped: 0 };
  const groupSettings = GroupSettingsSchema.safeParse(data[GROUP_SETTINGS_KEY]);
  const labels: CustomLabels = { ...EMPTY_LABELS };
  if (groupSettings.success) {
    const { urges = [], actions = [] } = groupSettings.data;
    labels.urge1 = (urges[0] ?? '').slice(0, 60);
    labels.urge2 = (urges[1] ?? '').slice(0, 60);
    labels.action1 = (actions[0] ?? '').slice(0, 60);
    labels.action2 = (actions[1] ?? '').slice(0, 60);
  }

  const weeks: Week[] = [];
  for (const [key, value] of Object.entries(data)) {
    const match = GROUP_WEEK_KEY.exec(key);
    if (!match) continue;
    const parsed = GroupWeekSchema.safeParse(value);
    if (!parsed.success) {
      counter.skipped++;
      continue;
    }
    const start = weekStartOf(match[1]!);
    const days: Week['days'] = {};
    for (const [index, rawDay] of Object.entries(parsed.data.days ?? {})) {
      const dayKey = DAY_KEYS[Number(index)];
      if (!dayKey) {
        counter.skipped++;
        continue;
      }
      const mapped: Record<string, unknown> = {};
      for (const [groupKey, v] of Object.entries(rawDay)) {
        const field = GROUP_DAY_FIELDS[groupKey];
        if (!field) {
          counter.skipped++;
          continue;
        }
        mapped[field] = field === 'meds' ? normalizeMeds(v) : v;
      }
      const day = pickValid(DayEntrySchema, mapped, counter);
      if (Object.keys(day).length) days[dayKey] = day;
    }
    const weeklyRaw: Record<string, unknown> = {};
    for (const [groupKey, v] of Object.entries(parsed.data.week ?? {})) {
      const field = GROUP_WEEK_FIELDS[groupKey];
      if (field) weeklyRaw[field] = v;
      else counter.skipped++;
    }
    const weekly = pickValid(WeeklyEntrySchema, weeklyRaw, counter);
    weeks.push(
      WeekSchema.parse({ start, days, weekly, labels, updatedAt: Date.now() }),
    );
  }
  if (weeks.length === 0) {
    return {
      ok: false,
      error: 'This backup doesn’t have any diary weeks in it.',
    };
  }
  weeks.sort((a, b) => a.start.localeCompare(b.start));
  return { ok: true, source: 'group-site', weeks, skipped: counter.skipped };
}

// --- Entry point ---------------------------------------------------------------

export function parseBackup(text: string): ImportResult {
  if (text.length > MAX_FILE_BYTES) {
    return { ok: false, error: 'That file is too big to be a diary backup.' };
  }
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return {
      ok: false,
      error:
        'That file isn’t a backup. Choose a .json file saved from Skillful or your group’s diary card.',
    };
  }

  const own = ExportFileSchema.safeParse(json);
  if (own.success) {
    if (own.data.weeks.length === 0 && !own.data.settings) {
      return { ok: false, error: 'This backup is empty.' };
    }
    return {
      ok: true,
      source: 'skillful',
      weeks: own.data.weeks,
      settings: own.data.settings,
      skipped: 0,
    };
  }

  const group = GroupFileSchema.safeParse(json);
  if (group.success) return fromGroupSite(group.data.data);

  if (
    typeof json === 'object' &&
    json !== null &&
    'app' in json &&
    json.app === 'skillful'
  ) {
    return {
      ok: false,
      error:
        'This Skillful backup is damaged or from a newer version, so it can’t be restored.',
    };
  }
  return {
    ok: false,
    error: 'That file isn’t a diary backup Skillful recognizes.',
  };
}
