import type { ReactNode } from 'react';
import { RATING_5, SKILL_USE_7 } from '@/shared/constants/card';
import { ChoiceGroup, type Choice } from './ChoiceGroup';

const CHOICES_5: Choice<number>[] = RATING_5.map((meaning, n) => ({
  value: n,
  label: n,
  ariaLabel: `${n}, ${meaning}`,
}));

const CHOICES_7: Choice<number>[] = SKILL_USE_7.map((meaning, n) => ({
  value: n,
  label: n,
  ariaLabel: `${n}, ${meaning}`,
}));

type RatingPillsProps = {
  label: ReactNode;
  value: number | undefined;
  onChange: (value: number | undefined) => void;
  scale?: 5 | 7;
  /** Shown under the label, e.g. the crisis line. */
  hint?: ReactNode;
  hideLabel?: boolean;
};

export function RatingPills({
  label,
  value,
  onChange,
  scale = 5,
  hint,
  hideLabel,
}: RatingPillsProps) {
  const meanings = scale === 7 ? SKILL_USE_7 : RATING_5;
  const meaning = value === undefined ? undefined : meanings[value];
  return (
    <ChoiceGroup
      legend={
        <span className="flex flex-wrap items-baseline justify-between gap-x-3">
          <span>{label}</span>
          <span
            className="min-w-0 text-right text-sm font-semibold text-accent-text"
            aria-live="polite"
          >
            {meaning ?? ''}
          </span>
        </span>
      }
      aside={hint}
      hideLegend={hideLabel}
      choices={scale === 7 ? CHOICES_7 : CHOICES_5}
      columns={scale === 7 ? 4 : 6}
      value={value}
      onChange={onChange}
    />
  );
}
