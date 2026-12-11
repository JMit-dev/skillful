import { useEffect, useState, type ReactNode } from 'react';
import { Icon } from '@/shared/components/ui/Icon';
import { cn } from '@/shared/utils/cn';
import { PIN_LENGTH } from '../utils/pin';

type PinPadProps = {
  title: ReactNode;
  /** Called when the person submits; resolve to an error message to show, or null. */
  onSubmit: (pin: string) => Promise<string | null> | string | null;
  /** Submit automatically at this length (unlock), or wait for the button (setup). */
  autoSubmitLength?: number;
  submitLabel?: string;
  footer?: ReactNode;
};

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function PinPad({
  title,
  onSubmit,
  autoSubmitLength,
  submitLabel = 'Continue',
  footer,
}: PinPadProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (value: string) => {
    setBusy(true);
    const message = await onSubmit(value);
    setBusy(false);
    if (message) {
      setError(message);
      setPin('');
    }
  };

  const press = (digit: string) => {
    if (busy || pin.length >= PIN_LENGTH.max) return;
    const next = pin + digit;
    setError('');
    setPin(next);
    if (autoSubmitLength && next.length === autoSubmitLength) void submit(next);
  };

  const back = () => setPin((p) => p.slice(0, -1));

  // Typing digits on a keyboard works too.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/^\d$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') back();
      else if (
        e.key === 'Enter' &&
        !autoSubmitLength &&
        pin.length >= PIN_LENGTH.min
      )
        void submit(pin);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const slots = autoSubmitLength ?? Math.max(PIN_LENGTH.min, pin.length);

  return (
    <div className="mx-auto w-full max-w-xs text-center">
      <h2 className="text-xl font-extrabold">{title}</h2>
      <div className="my-6 flex justify-center gap-3" aria-hidden="true">
        {Array.from({ length: slots }, (_, i) => (
          <span
            key={i}
            className={cn(
              'size-3.5 rounded-full transition-colors duration-150',
              i < pin.length ? 'bg-accent' : 'bg-sunken ring-1 ring-line',
            )}
          />
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {pin.length} {pin.length === 1 ? 'digit' : 'digits'} entered
      </p>
      <p role="alert" className="mb-3 min-h-6 text-sm font-bold text-danger">
        {error}
      </p>
      <div className="grid grid-cols-3 gap-3">
        {KEYS.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => press(k)}
            className="h-16 rounded-full bg-sunken text-2xl font-extrabold tabular-nums hover:bg-sunken-hover active:scale-95"
          >
            {k}
          </button>
        ))}
        <span />
        <button
          type="button"
          onClick={() => press('0')}
          className="h-16 rounded-full bg-sunken text-2xl font-extrabold hover:bg-sunken-hover active:scale-95"
        >
          0
        </button>
        <button
          type="button"
          onClick={back}
          aria-label="Delete last digit"
          className="grid h-16 place-items-center rounded-full text-muted hover:bg-sunken"
        >
          <Icon name="chevronLeft" size={28} />
        </button>
      </div>
      {!autoSubmitLength ? (
        <button
          type="button"
          disabled={pin.length < PIN_LENGTH.min || busy}
          onClick={() => void submit(pin)}
          className="mt-5 min-h-12 w-full rounded-full bg-accent font-bold text-accent-ink hover:bg-accent-hover disabled:opacity-40"
        >
          {submitLabel}
        </button>
      ) : null}
      {footer}
    </div>
  );
}
