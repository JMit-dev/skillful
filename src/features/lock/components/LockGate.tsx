import { useState, type ReactNode } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { Sheet } from '@/shared/components/ui/Sheet';
import { diaryStore } from '@/shared/utils/diaryStore';
import { lockStore, useLock } from '../hooks/useLock';
import { checkPin } from '../utils/pin';
import { PinPad } from './PinPad';

/** Shows the PIN screen instead of the app while locked. */
export function LockGate({ children }: { children: ReactNode }) {
  const { locked } = useLock();
  const [forgot, setForgot] = useState(false);

  if (!locked) return <>{children}</>;

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 py-10">
      <p className="mb-8 text-2xl font-black tracking-tight" translate="no">
        Skillful
      </p>
      <PinPad
        title="Enter your PIN"
        submitLabel="Unlock"
        onSubmit={async (pin) => {
          if (await checkPin(pin)) {
            lockStore.unlock();
            return null;
          }
          return 'That PIN didn’t match. Try again.';
        }}
        footer={
          <button
            type="button"
            onClick={() => setForgot(true)}
            className="mt-4 min-h-11 text-sm font-bold text-accent-text underline-offset-2 hover:underline"
          >
            Forgot your PIN?
          </button>
        }
      />
      <p className="mt-8 max-w-xs text-center text-sm text-muted">
        In crisis? Call or text{' '}
        <a href="tel:988" className="font-bold text-crisis underline">
          988
        </a>
        , or call{' '}
        <a href="tel:911" className="font-bold text-crisis underline">
          911
        </a>
        .
      </p>

      <Sheet
        open={forgot}
        onClose={() => setForgot(false)}
        title="Forgot your PIN?"
      >
        <div className="space-y-4">
          <p>
            Skillful can’t recover your PIN, because it’s never stored or sent
            anywhere.
          </p>
          <p>
            To get back in, you can erase everything Skillful has saved on this
            device and start fresh. If you saved a backup file before, you can
            restore it afterwards.
          </p>
          <div className="flex gap-3">
            <Button className="flex-1" onClick={() => setForgot(false)}>
              Go back
            </Button>
            <Button
              variant="danger"
              className="flex-1"
              onClick={() => {
                diaryStore.clearAll();
                lockStore.refresh();
                setForgot(false);
              }}
            >
              Erase and reset
            </Button>
          </div>
        </div>
      </Sheet>
    </main>
  );
}
