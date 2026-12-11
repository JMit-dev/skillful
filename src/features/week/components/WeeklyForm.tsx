import { Card } from '@/shared/components/ui/Card';
import { TextArea, TextField } from '@/shared/components/ui/Field';
import { RatingPills } from '@/shared/components/ui/RatingPills';
import { useDebouncedCallback } from '@/shared/hooks/useDebouncedCallback';
import type { Week, WeeklyEntry } from '@/shared/types/diary';
import { filledDayCount, frequencyLabel } from '@/shared/utils/cardView';
import { diaryStore } from '@/shared/utils/diaryStore';

type TextKey = 'increase' | 'decrease' | 'homework';

export function WeeklyForm({ week }: { week: Week }) {
  const { weekly, start } = week;
  const update = (patch: Partial<WeeklyEntry>) =>
    diaryStore.updateWeekly(start, patch);
  const text = useDebouncedCallback((key: TextKey, value: string) =>
    update({ [key]: value.trim() === '' ? undefined : value }),
  );
  const filled = filledDayCount(week);

  const textProps = (key: TextKey) => ({
    name: key,
    defaultValue: weekly[key] ?? '',
    onChange: (e: { target: { value: string } }) =>
      text.run(key, e.target.value),
    onBlur: text.flush,
    maxLength: 2000,
  });

  return (
    <Card id="weekly" title="This week" description="Answer these once a week.">
      <div className="space-y-5" key={start}>
        <div>
          <p className="mb-3 font-extrabold">
            I believe I can change or regulate my…
          </p>
          <div className="space-y-4">
            <RatingPills
              label="Emotions"
              value={weekly.beliefEmotions}
              onChange={(v) => update({ beliefEmotions: v })}
            />
            <RatingPills
              label="Thoughts"
              value={weekly.beliefThoughts}
              onChange={(v) => update({ beliefThoughts: v })}
            />
            <RatingPills
              label="Actions"
              value={weekly.beliefActions}
              onChange={(v) => update({ beliefActions: v })}
            />
          </div>
        </div>
        <RatingPills
          label="Urge to quit therapy"
          value={weekly.urgeQuit}
          onChange={(v) => update({ urgeQuit: v })}
        />
        <TextField label="Behavior to increase" {...textProps('increase')} />
        <TextField label="Behavior to decrease" {...textProps('decrease')} />
        <TextArea label="Homework" {...textProps('homework')} />
        <p className="rounded-2xl bg-sunken px-4 py-3 text-sm">
          How often you filled this out:{' '}
          <strong className="tabular-nums">{frequencyLabel(filled)}</strong>
          {filled > 0 ? (
            <span className="text-muted tabular-nums">
              {' '}
              ({filled} of 7 days)
            </span>
          ) : null}
        </p>
      </div>
    </Card>
  );
}
