import { Card } from '@/shared/components/ui/Card';
import { TextField } from '@/shared/components/ui/Field';
import { useDebouncedCallback } from '@/shared/hooks/useDebouncedCallback';
import type { CustomLabels, Week } from '@/shared/types/diary';
import { diaryStore } from '@/shared/utils/diaryStore';

const FIELDS: {
  key: keyof CustomLabels;
  label: string;
  placeholder: string;
}[] = [
  { key: 'urge1', label: 'Urge 1', placeholder: 'e.g. Isolate…' },
  { key: 'urge2', label: 'Urge 2', placeholder: 'e.g. Binge eat…' },
  { key: 'action1', label: 'Action 1', placeholder: 'e.g. Skipped meals…' },
  { key: 'action2', label: 'Action 2', placeholder: 'e.g. Lashed out…' },
];

export function LabelsForm({ week }: { week: Week }) {
  const save = useDebouncedCallback((key: keyof CustomLabels, value: string) =>
    diaryStore.setLabels(week.start, { [key]: value.trim() }),
  );
  return (
    <Card
      id="own"
      title="Your own urges and actions"
      description="Your therapist may ask you to track other urges or actions. Name them here and they’re added to every day this week. New weeks keep the same names."
    >
      <div className="grid gap-4 sm:grid-cols-2" key={week.start}>
        {FIELDS.map((f) => (
          <TextField
            key={f.key}
            label={f.label}
            name={f.key}
            placeholder={f.placeholder}
            maxLength={60}
            defaultValue={week.labels[f.key]}
            onChange={(e) => save.run(f.key, e.target.value)}
            onBlur={save.flush}
          />
        ))}
      </div>
    </Card>
  );
}
