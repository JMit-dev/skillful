import {
  useId,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { cn } from '@/shared/utils/cn';

const control =
  'w-full rounded-2xl border border-line bg-sunken px-4 text-base text-ink placeholder:text-muted/80 transition-[border-color,background-color] duration-150 hover:border-muted/40 focus:border-accent focus:bg-surface focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/30';

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
};

export function TextField({
  label,
  hint,
  className,
  id,
  ...props
}: TextFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className={className}>
      <label htmlFor={inputId} className="mb-1.5 block font-bold">
        {label}
      </label>
      <input
        id={inputId}
        autoComplete="off"
        className={cn(control, 'min-h-12')}
        aria-describedby={hint ? `${inputId}-hint` : undefined}
        {...props}
      />
      {hint ? (
        <p id={`${inputId}-hint`} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
};

export function TextArea({ label, className, id, ...props }: TextAreaProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className={className}>
      <label htmlFor={inputId} className="mb-1.5 block font-bold">
        {label}
      </label>
      <textarea
        id={inputId}
        autoComplete="off"
        rows={3}
        className={cn(control, 'min-h-24 resize-y py-3 leading-relaxed')}
        {...props}
      />
    </div>
  );
}
