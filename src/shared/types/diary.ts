import { z } from 'zod';
import { DAY_KEYS, SKILL_COUNT } from '@/shared/constants/card';

export const Rating5Schema = z.int().min(0).max(5);
export const Rating7Schema = z.int().min(0).max(7);
export const YesNoSchema = z.enum(['yes', 'no']);
export const MedsSchema = z.enum(['yes', 'no', 'not-taking']);
export const TimeSchema = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);
export const IsoDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const SkillIdSchema = z.int().min(1).max(SKILL_COUNT);

export const DayKeySchema = z.enum(DAY_KEYS);

const text = z.string().max(2000);

export const DayEntrySchema = z.object({
  urgeSi: Rating5Schema.optional(),
  urgeSelfHarm: Rating5Schema.optional(),
  urgeCustom1: Rating5Schema.optional(),
  urgeCustom2: Rating5Schema.optional(),
  actSelfHarm: YesNoSchema.optional(),
  actCustom1: YesNoSchema.optional(),
  actCustom2: YesNoSchema.optional(),
  drugUrge: Rating5Schema.optional(),
  drugAmount: text.optional(),
  meds: MedsSchema.optional(),
  sleptAt: TimeSchema.optional(),
  wokeAt: TimeSchema.optional(),
  misery: Rating5Schema.optional(),
  sadness: Rating5Schema.optional(),
  fear: Rating5Schema.optional(),
  shame: Rating5Schema.optional(),
  anger: Rating5Schema.optional(),
  joy: Rating5Schema.optional(),
  love: Rating5Schema.optional(),
  skillUse: Rating7Schema.optional(),
  reviewed: z.boolean().optional(),
  skills: z.array(SkillIdSchema).max(SKILL_COUNT).optional(),
});
export type DayEntry = z.infer<typeof DayEntrySchema>;

export const WeeklyEntrySchema = z.object({
  beliefEmotions: Rating5Schema.optional(),
  beliefThoughts: Rating5Schema.optional(),
  beliefActions: Rating5Schema.optional(),
  urgeQuit: Rating5Schema.optional(),
  increase: text.optional(),
  decrease: text.optional(),
  homework: text.optional(),
});
export type WeeklyEntry = z.infer<typeof WeeklyEntrySchema>;

export const CustomLabelsSchema = z.object({
  urge1: z.string().max(60).default(''),
  urge2: z.string().max(60).default(''),
  action1: z.string().max(60).default(''),
  action2: z.string().max(60).default(''),
});
export type CustomLabels = z.infer<typeof CustomLabelsSchema>;

export const EMPTY_LABELS: CustomLabels = {
  urge1: '',
  urge2: '',
  action1: '',
  action2: '',
};

export const WeekSchema = z.object({
  /** Monday of the week, local date. */
  start: IsoDateSchema,
  days: z.partialRecord(DayKeySchema, DayEntrySchema).default({}),
  weekly: WeeklyEntrySchema.default({}),
  /** Custom urge/action names, stored per week so renaming never rewrites history. */
  labels: CustomLabelsSchema.default(EMPTY_LABELS),
  updatedAt: z.number().int().nonnegative().default(0),
});
export type Week = z.infer<typeof WeekSchema>;

export const ThemeSchema = z.enum(['system', 'light', 'dark']);
export type Theme = z.infer<typeof ThemeSchema>;

export const SettingsSchema = z.object({
  theme: ThemeSchema.default('system'),
  hiddenFields: z.array(z.string()).default([]),
  hiddenSkills: z.array(SkillIdSchema).default([]),
  /** Printed on the card only. */
  name: z.string().max(80).default(''),
  /** The first-visit privacy note was dismissed. */
  seenIntro: z.boolean().default(false),
});
export type Settings = z.infer<typeof SettingsSchema>;

export const DEFAULT_SETTINGS: Settings = SettingsSchema.parse({});

export const LockSchema = z.object({
  salt: z.string().min(8),
  hash: z.string().min(16),
});
export type Lock = z.infer<typeof LockSchema>;

export const EXPORT_APP = 'skillful';
export const EXPORT_VERSION = 1;

export const ExportFileSchema = z.object({
  app: z.literal(EXPORT_APP),
  version: z.literal(EXPORT_VERSION),
  exportedAt: z.string(),
  weeks: z.array(WeekSchema),
  settings: SettingsSchema.optional(),
});
export type ExportFile = z.infer<typeof ExportFileSchema>;
