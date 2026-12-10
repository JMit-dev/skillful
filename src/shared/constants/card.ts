// The diary card, as data. Field ids, scales and skill numbering match the
// group's paper card (Program Manual Appendix P) so nothing is lost moving
// between paper, the group's site and Skillful.

export const RATING_5 = [
  'Not at all',
  'A little bit',
  'Somewhat',
  'Rather strong',
  'Very strong',
  'Extremely strong',
] as const;

export const SKILL_USE_7 = [
  'Not thought about or used',
  'Thought about, not used, didn’t want to',
  'Thought about, not used, wanted to',
  'Tried, but couldn’t use them',
  'Tried, could do them, but they didn’t help',
  'Tried, could use them, helped',
  'Didn’t try, used them, didn’t help',
  'Didn’t try, used them, helped',
] as const;

export const DAY_KEYS = [
  'mon',
  'tue',
  'wed',
  'thu',
  'fri',
  'sat',
  'sun',
] as const;
export type DayKey = (typeof DAY_KEYS)[number];

export const DAY_NAMES: Record<DayKey, { short: string; long: string }> = {
  mon: { short: 'Mon', long: 'Monday' },
  tue: { short: 'Tue', long: 'Tuesday' },
  wed: { short: 'Wed', long: 'Wednesday' },
  thu: { short: 'Thu', long: 'Thursday' },
  fri: { short: 'Fri', long: 'Friday' },
  sat: { short: 'Sat', long: 'Saturday' },
  sun: { short: 'Sun', long: 'Sunday' },
};

export type FieldKind =
  'rating5' | 'rating7' | 'yesno' | 'meds' | 'time' | 'text' | 'check';

export type FieldGroup =
  'urges' | 'actions' | 'drugs' | 'meds' | 'sleep' | 'emotions' | 'skills';

export const EMOTION_IDS = [
  'misery',
  'sadness',
  'fear',
  'shame',
  'anger',
  'joy',
  'love',
] as const;
export type EmotionId = (typeof EMOTION_IDS)[number];

export const FIELD_IDS = [
  'urgeSi',
  'urgeSelfHarm',
  'urgeCustom1',
  'urgeCustom2',
  'actSelfHarm',
  'actCustom1',
  'actCustom2',
  'drugUrge',
  'drugAmount',
  'meds',
  'sleptAt',
  'wokeAt',
  ...EMOTION_IDS,
  'skillUse',
  'reviewed',
] as const;
export type FieldId = (typeof FIELD_IDS)[number];

export type FieldDef = {
  id: FieldId;
  /** Label in the daily form. */
  label: string;
  /** Short label for the week grid and printout. */
  short: string;
  group: FieldGroup;
  kind: FieldKind;
  /** Custom fields take their label from the week's custom labels. */
  custom?: 'urge1' | 'urge2' | 'action1' | 'action2';
};

export const FIELDS: readonly FieldDef[] = [
  {
    id: 'urgeSi',
    label: 'Suicidal thoughts (SI)',
    short: 'SI',
    group: 'urges',
    kind: 'rating5',
  },
  {
    id: 'urgeSelfHarm',
    label: 'Self-harm',
    short: 'Self-harm urge',
    group: 'urges',
    kind: 'rating5',
  },
  {
    id: 'urgeCustom1',
    label: 'Your urge 1',
    short: 'Urge 1',
    group: 'urges',
    kind: 'rating5',
    custom: 'urge1',
  },
  {
    id: 'urgeCustom2',
    label: 'Your urge 2',
    short: 'Urge 2',
    group: 'urges',
    kind: 'rating5',
    custom: 'urge2',
  },
  {
    id: 'actSelfHarm',
    label: 'Self-harm',
    short: 'Self-harm',
    group: 'actions',
    kind: 'yesno',
  },
  {
    id: 'actCustom1',
    label: 'Your action 1',
    short: 'Action 1',
    group: 'actions',
    kind: 'yesno',
    custom: 'action1',
  },
  {
    id: 'actCustom2',
    label: 'Your action 2',
    short: 'Action 2',
    group: 'actions',
    kind: 'yesno',
    custom: 'action2',
  },
  {
    id: 'drugUrge',
    label: 'Urge to use alcohol or drugs',
    short: 'Alcohol/drug urge',
    group: 'drugs',
    kind: 'rating5',
  },
  {
    id: 'drugAmount',
    label: 'Amount and type',
    short: 'Amount/type',
    group: 'drugs',
    kind: 'text',
  },
  {
    id: 'meds',
    label: 'Took medications as prescribed?',
    short: 'Meds as prescribed',
    group: 'meds',
    kind: 'meds',
  },
  {
    id: 'sleptAt',
    label: 'Went to sleep',
    short: 'Went to sleep',
    group: 'sleep',
    kind: 'time',
  },
  {
    id: 'wokeAt',
    label: 'Woke up',
    short: 'Woke up',
    group: 'sleep',
    kind: 'time',
  },
  {
    id: 'misery',
    label: 'Physical misery',
    short: 'Physical misery',
    group: 'emotions',
    kind: 'rating5',
  },
  {
    id: 'sadness',
    label: 'Sadness',
    short: 'Sadness',
    group: 'emotions',
    kind: 'rating5',
  },
  {
    id: 'fear',
    label: 'Fear',
    short: 'Fear',
    group: 'emotions',
    kind: 'rating5',
  },
  {
    id: 'shame',
    label: 'Shame & guilt',
    short: 'Shame & guilt',
    group: 'emotions',
    kind: 'rating5',
  },
  {
    id: 'anger',
    label: 'Anger',
    short: 'Anger',
    group: 'emotions',
    kind: 'rating5',
  },
  { id: 'joy', label: 'Joy', short: 'Joy', group: 'emotions', kind: 'rating5' },
  {
    id: 'love',
    label: 'Love',
    short: 'Love',
    group: 'emotions',
    kind: 'rating5',
  },
  {
    id: 'skillUse',
    label: 'Skill use today',
    short: 'Skill use (0–7)',
    group: 'skills',
    kind: 'rating7',
  },
  { id: 'reviewed', label: 'R ✔', short: 'R', group: 'skills', kind: 'check' },
];

export const FIELD_GROUP_LABELS: Record<FieldGroup, string> = {
  urges: 'Highest urge to',
  actions: 'Actions',
  drugs: 'Alcohol or drugs',
  meds: 'Medication',
  sleep: 'Sleep',
  emotions: 'Emotions',
  skills: 'Skills',
};

export const MODULES = [
  'mindfulness',
  'distress',
  'emotion',
  'interpersonal',
] as const;
export type ModuleId = (typeof MODULES)[number];

export const MODULE_NAMES: Record<ModuleId, string> = {
  mindfulness: 'Mindfulness',
  distress: 'Distress Tolerance',
  emotion: 'Emotion Regulation',
  interpersonal: 'Interpersonal Effectiveness',
};

export type Skill = {
  /** Number on the paper card, 1–31. */
  id: number;
  module: ModuleId;
  name: string;
  /** Parenthetical from the card, if any. */
  hint?: string;
  /** Short plain-language description, written for Skillful. */
  description: string;
};

export const SKILLS: readonly Skill[] = [
  {
    id: 1,
    module: 'mindfulness',
    name: 'Wise Mind',
    description:
      'The middle ground between emotion mind and reasonable mind, where feelings and facts both count and you know what fits.',
  },
  {
    id: 2,
    module: 'mindfulness',
    name: 'Observe',
    hint: 'just notice what’s going on inside',
    description:
      'Notice thoughts, feelings and sensations without pushing them away or holding on.',
  },
  {
    id: 3,
    module: 'mindfulness',
    name: 'Describe',
    hint: 'put words to the experience',
    description:
      'Name what you notice in plain, factual words, without opinions or interpretations.',
  },
  {
    id: 4,
    module: 'mindfulness',
    name: 'Participate',
    hint: 'enter into the experience',
    description:
      'Throw yourself fully into what you are doing, without holding back or watching yourself.',
  },
  {
    id: 5,
    module: 'mindfulness',
    name: 'Don’t judge',
    hint: 'nonjudgmental stance',
    description:
      'Stick to the facts. Drop “good”, “bad”, “should” and notice judgments when they show up.',
  },
  {
    id: 6,
    module: 'mindfulness',
    name: 'Stay focused',
    hint: 'one-mindfully, in the moment',
    description:
      'Do one thing at a time with your full attention, and gently come back when your mind wanders.',
  },
  {
    id: 7,
    module: 'mindfulness',
    name: 'Do what works',
    hint: 'effectiveness',
    description:
      'Focus on what actually helps you reach your goal, rather than on being right.',
  },
  {
    id: 8,
    module: 'distress',
    name: 'STOP',
    description:
      'Stop, take a step back, observe, then proceed mindfully. A pause before acting on an urge.',
  },
  {
    id: 9,
    module: 'distress',
    name: 'Wise Mind ACCEPTS',
    hint: 'distract',
    description:
      'Get through a crisis by shifting attention: activities, contributing, comparisons, other emotions, pushing away, thoughts, sensations.',
  },
  {
    id: 10,
    module: 'distress',
    name: 'Self-soothe',
    hint: 'six senses',
    description:
      'Comfort yourself through sight, sound, smell, taste, touch and movement.',
  },
  {
    id: 11,
    module: 'distress',
    name: 'IMPROVE the moment',
    description:
      'Make a hard moment more bearable: imagery, meaning, prayer, relaxation, one thing, a brief vacation, encouragement.',
  },
  {
    id: 12,
    module: 'distress',
    name: 'Pros and cons',
    description:
      'Weigh acting on an urge against resisting it, both short and long term, before you decide.',
  },
  {
    id: 13,
    module: 'distress',
    name: 'TIPP',
    description:
      'Change your body chemistry fast: cold temperature, intense exercise, paced breathing, paired muscle relaxation.',
  },
  {
    id: 14,
    module: 'distress',
    name: 'Radical acceptance',
    hint: 'turning the mind',
    description:
      'Accept reality as it is, all the way, even when you don’t like it. Choose acceptance again each time you drift.',
  },
  {
    id: 15,
    module: 'distress',
    name: 'Willingness',
    description:
      'Do what the situation needs, wholeheartedly, instead of refusing or giving up (willfulness).',
  },
  {
    id: 16,
    module: 'distress',
    name: 'Mindfulness of current thoughts',
    description:
      'See thoughts as thoughts, not facts. Let them come and go without acting on them.',
  },
  {
    id: 17,
    module: 'emotion',
    name: 'Mindfulness of current emotions',
    description:
      'Feel an emotion as a wave: notice it in your body, don’t push it away or amplify it.',
  },
  {
    id: 18,
    module: 'emotion',
    name: 'Engage in pleasant activities',
    description: 'Build positive experiences now, on purpose, every day.',
  },
  {
    id: 19,
    module: 'emotion',
    name: 'Work toward long-term goals',
    description:
      'Take small steps toward goals that matter to you, building a life worth living.',
  },
  {
    id: 20,
    module: 'emotion',
    name: 'Build mastery',
    description:
      'Do something a little hard each day to feel capable and in control.',
  },
  {
    id: 21,
    module: 'emotion',
    name: 'Cope ahead',
    description:
      'Plan and rehearse how you’ll handle a hard situation before it happens.',
  },
  {
    id: 22,
    module: 'emotion',
    name: 'PLEASE skills',
    description:
      'Care for your body to lower emotional vulnerability: treat illness, eat and sleep well, avoid mood-altering drugs, exercise.',
  },
  {
    id: 23,
    module: 'emotion',
    name: 'Opposite action',
    hint: 'to current emotion',
    description:
      'When an emotion doesn’t fit the facts, act opposite to its urge, all the way.',
  },
  {
    id: 24,
    module: 'emotion',
    name: 'Check the facts',
    description:
      'Ask whether your emotion and its intensity fit the facts of the situation.',
  },
  {
    id: 25,
    module: 'emotion',
    name: 'Problem solving',
    description:
      'When the emotion fits the facts, change the situation: define the problem, brainstorm, pick a solution, act.',
  },
  {
    id: 26,
    module: 'interpersonal',
    name: 'DEAR MAN',
    hint: 'getting what you want',
    description:
      'Ask for what you want or say no: describe, express, assert, reinforce; stay mindful, appear confident, negotiate.',
  },
  {
    id: 27,
    module: 'interpersonal',
    name: 'GIVE',
    hint: 'improving the relationship',
    description:
      'Keep the relationship strong: be gentle, act interested, validate, use an easy manner.',
  },
  {
    id: 28,
    module: 'interpersonal',
    name: 'FAST',
    hint: 'feeling effective and keeping your self-respect',
    description:
      'Keep your self-respect: be fair, no needless apologies, stick to your values, be truthful.',
  },
  {
    id: 29,
    module: 'interpersonal',
    name: 'Walking the Middle Path',
    hint: 'dialectics',
    description:
      'Look for the truth on both sides. Replace “either/or” with “both/and”.',
  },
  {
    id: 30,
    module: 'interpersonal',
    name: 'Validation',
    description:
      'Let others (and yourself) know their feelings and actions make sense given the situation.',
  },
  {
    id: 31,
    module: 'interpersonal',
    name: 'Strategies to change behavior',
    description:
      'Use reinforcement, shaping and natural consequences to increase behaviors you want and decrease ones you don’t.',
  },
];

export const SKILL_COUNT = SKILLS.length;
