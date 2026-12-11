import type { FieldDef } from '@/shared/constants/card';
import type { DayEntry } from '@/shared/types/diary';

const timeFormat = new Intl.DateTimeFormat(undefined, {
  hour: 'numeric',
  minute: '2-digit',
});

/** Compact text for a week-grid cell, and a spoken version for screen readers. */
export function cellText(
  field: FieldDef,
  day: DayEntry | undefined,
): { short: string; spoken: string; sub?: string } {
  const value = day?.[field.id as keyof DayEntry];
  if (value === undefined) return { short: '', spoken: 'empty' };
  switch (field.kind) {
    case 'rating5':
    case 'rating7':
      return { short: String(value), spoken: String(value) };
    case 'yesno':
      return value === 'yes'
        ? { short: 'Y', spoken: 'yes' }
        : { short: 'N', spoken: 'no' };
    case 'meds':
      return value === 'yes'
        ? { short: 'Y', spoken: 'yes' }
        : value === 'no'
          ? { short: 'N', spoken: 'no' }
          : { short: '–', spoken: 'not taking' };
    case 'check':
      return { short: 'yes', spoken: 'checked' };
    case 'time': {
      const [h, m] = String(value).split(':').map(Number);
      const d = new Date(2000, 0, 1, h, m);
      const spoken = timeFormat.format(d);
      const match = /^(.*?)\s?([AP]M)$/i.exec(spoken);
      return match
        ? { short: match[1]!, sub: match[2]!.toLowerCase(), spoken }
        : { short: spoken, spoken };
    }
    case 'text':
      return { short: '•', spoken: String(value) };
  }
}
