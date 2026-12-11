import type { FieldDef } from '@/shared/constants/card';
import type { DayEntry } from '@/shared/types/diary';
import { ChoiceGroup } from '@/shared/components/ui/ChoiceGroup';
import { RatingPills } from '@/shared/components/ui/RatingPills';
import { useDebouncedCallback } from '@/shared/hooks/useDebouncedCallback';
import { cn } from '@/shared/utils/cn';

type FieldEditorProps = {
  field: FieldDef;
  label: string;
  day: DayEntry | undefined;
  onChange: (patch: Partial<DayEntry>) => void;
  /** Remounts text inputs when the day changes. */
  contextKey: string;
};

const YES_NO = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
] as const;

const MEDS = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'not-taking', label: 'Not taking' },
] as const;

const crisisLine = (
  <span className="text-crisis">
    Thinking about suicide? Call or text{' '}
    <a href="tel:988" className="font-bold underline underline-offset-2">
      988
    </a>
    , or call{' '}
    <a href="tel:911" className="font-bold underline underline-offset-2">
      911
    </a>
    .
  </span>
);

const inputClass =
  'min-h-12 w-full rounded-2xl border border-line bg-sunken px-4 text-base text-ink placeholder:text-muted/80 transition-[border-color,background-color] duration-150 focus:border-accent focus:bg-surface focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/30';

/** The editor for one diary field, used by the day form and the week grid. */
export function FieldEditor({
  field,
  label,
  day,
  onChange,
  contextKey,
}: FieldEditorProps) {
  const text = useDebouncedCallback((value: string) =>
    onChange({ [field.id]: value.trim() === '' ? undefined : value }),
  );
  const value = day?.[field.id as keyof DayEntry];

  switch (field.kind) {
    case 'rating5':
    case 'rating7':
      return (
        <RatingPills
          label={label}
          scale={field.kind === 'rating7' ? 7 : 5}
          value={value as number | undefined}
          onChange={(v) => onChange({ [field.id]: v })}
          hint={field.id === 'urgeSi' ? crisisLine : undefined}
        />
      );
    case 'yesno':
      return (
        <ChoiceGroup
          legend={label}
          choices={YES_NO}
          value={value as 'yes' | 'no' | undefined}
          onChange={(v) => onChange({ [field.id]: v })}
        />
      );
    case 'meds':
      return (
        <ChoiceGroup
          legend={label}
          choices={MEDS}
          value={value as 'yes' | 'no' | 'not-taking' | undefined}
          onChange={(v) => onChange({ meds: v })}
        />
      );
    case 'check': {
      const checked = value === true;
      return (
        <label className="flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-2xl bg-sunken px-4 font-bold hover:bg-sunken-hover">
          <span>{label}</span>
          <input
            type="checkbox"
            className="size-6 accent-[var(--accent)]"
            checked={checked}
            onChange={(e) =>
              onChange({ reviewed: e.target.checked ? true : undefined })
            }
          />
        </label>
      );
    }
    case 'time':
      return (
        <label className="block">
          <span className="mb-1.5 block font-bold">{label}</span>
          <input
            key={contextKey}
            type="time"
            name={field.id}
            defaultValue={(value as string | undefined) ?? ''}
            onChange={(e) =>
              onChange({ [field.id]: e.target.value || undefined })
            }
            className={cn(inputClass, 'tabular-nums')}
          />
        </label>
      );
    case 'text':
      return (
        <label className="block">
          <span className="mb-1.5 block font-bold">{label}</span>
          <input
            key={contextKey}
            type="text"
            name={field.id}
            autoComplete="off"
            maxLength={200}
            placeholder="e.g. none, or 2 beers…"
            defaultValue={(value as string | undefined) ?? ''}
            onChange={(e) => text.run(e.target.value)}
            onBlur={text.flush}
            className={inputClass}
          />
        </label>
      );
  }
}
