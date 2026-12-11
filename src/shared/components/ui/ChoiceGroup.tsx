import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

export type Choice<T extends string | number> = {
  value: T;
  label: ReactNode;
  /** Spoken name, when the visible label is just a number or symbol. */
  ariaLabel?: string;
};

type ChoiceGroupProps<T extends string | number> = {
  legend: ReactNode;
  /** Extra line under the legend (hint, crisis line, meaning of the value). */
  aside?: ReactNode;
  choices: readonly Choice<T>[];
  value: T | undefined;
  /** Called with undefined when the selected choice is tapped again. */
  onChange: (value: T | undefined) => void;
  columns?: number;
  size?: 'md' | 'lg';
  hideLegend?: boolean;
  className?: string;
};

/**
 * A row of toggle buttons where one can be chosen. Tapping the chosen one again
 * clears it, the same as the group's diary card.
 */
export function ChoiceGroup<T extends string | number>({
  legend,
  aside,
  choices,
  value,
  onChange,
  columns,
  size = 'md',
  hideLegend,
  className,
}: ChoiceGroupProps<T>) {
  return (
    <fieldset className={cn('min-w-0', className)}>
      <legend
        className={cn(
          'mb-2 w-full font-bold leading-snug',
          hideLegend && 'sr-only',
        )}
      >
        {legend}
      </legend>
      {aside ? <div className="-mt-1 mb-2 text-sm">{aside}</div> : null}
      <div
        className="grid gap-1.5"
        style={{
          gridTemplateColumns: `repeat(${columns ?? choices.length}, minmax(0, 1fr))`,
        }}
      >
        {choices.map((choice) => {
          const selected = choice.value === value;
          return (
            <button
              key={choice.value}
              type="button"
              aria-pressed={selected}
              aria-label={choice.ariaLabel}
              onClick={() => onChange(selected ? undefined : choice.value)}
              className={cn(
                'settle flex items-center justify-center rounded-full px-2 font-extrabold tabular-nums transition-[background-color,color,transform] duration-150 active:scale-95',
                size === 'lg' ? 'min-h-12 text-lg' : 'min-h-11 text-base',
                selected
                  ? 'bg-accent text-accent-ink'
                  : 'bg-sunken text-ink hover:bg-sunken-hover',
              )}
            >
              {choice.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
