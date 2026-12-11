import { useState } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';
import { Icon } from '@/shared/components/ui/Icon';
import { Sheet } from '@/shared/components/ui/Sheet';
import { lockStore, useLock } from '../hooks/useLock';
import { checkPin, removePin, setPin } from '../utils/pin';
import { PinPad } from './PinPad';

type Step = 'idle' | 'current' | 'new' | 'confirm' | 'remove';

export function LockSettings() {
  const { enabled } = useLock();
  const [step, setStep] = useState<Step>('idle');
  const [first, setFirst] = useState('');
  const [done, setDone] = useState('');

  const close = () => {
    setStep('idle');
    setFirst('');
  };

  const titles: Record<Exclude<Step, 'idle'>, string> = {
    current: 'Enter your current PIN',
    new: 'Choose a 4 to 8 digit PIN',
    confirm: 'Enter it again',
    remove: 'Enter your PIN to turn it off',
  };

  return (
    <Card
      id="lock"
      title="PIN lock"
      description="Ask for a PIN when Skillful opens, so someone else picking up your phone can’t see your card."
    >
      <p className="mb-4 flex gap-2 rounded-2xl bg-sunken px-4 py-3 text-sm">
        <Icon
          name="info"
          size={20}
          className="mt-0.5 shrink-0 text-accent-text"
        />
        <span>
          This is a privacy screen, not encryption. Your answers are still saved
          unencrypted in this browser, so anyone who can get into your browser’s
          storage could read them. If you forget the PIN, the only way back in
          is to erase Skillful’s data.
        </span>
      </p>
      <div className="flex flex-wrap gap-3">
        {enabled ? (
          <>
            <Button onClick={() => setStep('current')}>Change PIN</Button>
            <Button variant="danger" onClick={() => setStep('remove')}>
              Turn off PIN
            </Button>
            <Button variant="ghost" onClick={() => lockStore.lock()}>
              <Icon name="lock" size={20} />
              Lock now
            </Button>
          </>
        ) : (
          <Button variant="primary" onClick={() => setStep('new')}>
            <Icon name="lock" size={20} />
            Set a PIN
          </Button>
        )}
      </div>
      <p
        role="status"
        aria-live="polite"
        className="mt-3 text-sm text-muted empty:hidden"
      >
        {done}
      </p>

      <Sheet open={step !== 'idle'} onClose={close} title="PIN lock">
        {step !== 'idle' ? (
          <PinPad
            key={step}
            title={titles[step]}
            submitLabel={
              step === 'confirm'
                ? 'Save PIN'
                : step === 'remove'
                  ? 'Turn off'
                  : 'Next'
            }
            onSubmit={async (pin) => {
              if (step === 'current') {
                if (!(await checkPin(pin))) return 'That PIN didn’t match.';
                setStep('new');
              } else if (step === 'new') {
                setFirst(pin);
                setStep('confirm');
              } else if (step === 'confirm') {
                if (pin !== first) {
                  setFirst('');
                  setStep('new');
                  return null;
                }
                await setPin(pin);
                lockStore.refresh();
                setDone('PIN saved. Skillful will ask for it when it opens.');
                close();
              } else if (step === 'remove') {
                if (!(await checkPin(pin))) return 'That PIN didn’t match.';
                removePin();
                lockStore.refresh();
                setDone('PIN turned off.');
                close();
              }
              return null;
            }}
          />
        ) : null}
      </Sheet>
    </Card>
  );
}
