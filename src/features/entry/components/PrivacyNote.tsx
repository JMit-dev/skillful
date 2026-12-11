import { Link } from 'react-router';
import { Button } from '@/shared/components/ui/Button';
import { Icon } from '@/shared/components/ui/Icon';
import { diaryStore } from '@/shared/utils/diaryStore';

/** Shown until dismissed: where the card is saved, and how to keep it safe. */
export function PrivacyNote() {
  return (
    <section
      aria-labelledby="privacy-title"
      className="mb-4 rounded-card bg-accent-soft p-4 sm:p-5"
    >
      <h2 id="privacy-title" className="flex items-center gap-2 font-extrabold">
        <Icon name="lock" size={20} className="text-accent-text" />
        Saved only on this device
      </h2>
      <p className="mt-1.5 text-[0.95rem] leading-relaxed">
        Nothing you enter is sent anywhere, not to this site and not to your
        group. Come back on this same device and browser and your answers will
        be here. Anyone who uses this browser can see them, so you can{' '}
        <Link
          to="/settings#lock"
          className="font-bold text-accent-text underline underline-offset-2"
        >
          add a PIN
        </Link>
        .
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Button
          variant="primary"
          className="min-h-11"
          onClick={() => diaryStore.updateSettings({ seenIntro: true })}
        >
          Got it
        </Button>
        <Link
          to="/settings#backup"
          className="inline-flex min-h-11 items-center font-bold text-accent-text underline-offset-2 hover:underline"
        >
          How to keep it from getting lost
        </Link>
      </div>
    </section>
  );
}
