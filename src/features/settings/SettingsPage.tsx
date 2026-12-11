import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import {
  FIELDS,
  FIELD_GROUP_LABELS,
  MODULES,
  MODULE_NAMES,
  SKILLS,
  type FieldGroup,
} from '@/shared/constants/card';
import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';
import { ChoiceGroup } from '@/shared/components/ui/ChoiceGroup';
import { TextField } from '@/shared/components/ui/Field';
import { Icon } from '@/shared/components/ui/Icon';
import { Sheet } from '@/shared/components/ui/Sheet';
import { useDebouncedCallback } from '@/shared/hooks/useDebouncedCallback';
import { useSettings } from '@/shared/hooks/useDiary';
import type { Theme } from '@/shared/types/diary';
import { diaryStore } from '@/shared/utils/diaryStore';
import { ToggleRow } from './components/ToggleRow';

type SettingsPageProps = {
  /** PIN lock section, supplied by the app. */
  lockSection?: ReactNode;
  /** Save/restore buttons, supplied by the app. */
  backupActions?: ReactNode;
};

const THEMES = [
  { value: 'system', label: 'Match phone' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
] as const;

const GROUPS: FieldGroup[] = [
  'urges',
  'actions',
  'drugs',
  'meds',
  'sleep',
  'emotions',
  'skills',
];

function usePersistence() {
  const [persisted, setPersisted] = useState<boolean | null>(null);
  useEffect(() => {
    void navigator.storage?.persisted?.().then(setPersisted);
  }, []);
  const request = async () => {
    const granted = (await navigator.storage?.persist?.()) ?? false;
    setPersisted(granted);
  };
  return { persisted, request };
}

export function SettingsPage({
  lockSection,
  backupActions,
}: SettingsPageProps) {
  const settings = useSettings();
  const [confirmClear, setConfirmClear] = useState(false);
  const [cleared, setCleared] = useState(false);
  const { persisted, request } = usePersistence();
  const saveName = useDebouncedCallback((name: string) =>
    diaryStore.updateSettings({ name: name.trim() }),
  );

  const hiddenFields = new Set(settings.hiddenFields);
  const hiddenSkills = new Set(settings.hiddenSkills);

  const toggleField = (id: string, show: boolean) => {
    const next = new Set(hiddenFields);
    if (show) next.delete(id);
    else next.add(id);
    diaryStore.updateSettings({ hiddenFields: [...next] });
  };
  const toggleSkill = (id: number, show: boolean) => {
    const next = new Set(hiddenSkills);
    if (show) next.delete(id);
    else next.add(id);
    diaryStore.updateSettings({
      hiddenSkills: [...next].sort((a, b) => a - b),
    });
  };

  return (
    <>
      <header className="mb-4">
        <h1 className="text-[1.75rem] leading-tight font-extrabold">
          Settings
        </h1>
      </header>

      <div className="space-y-4">
        <Card title="Appearance">
          <ChoiceGroup
            legend="Theme"
            choices={THEMES}
            value={settings.theme}
            onChange={(theme) =>
              diaryStore.updateSettings({ theme: (theme ?? 'system') as Theme })
            }
          />
        </Card>

        <Card title="Your name" description="Only shown on the printed card.">
          <TextField
            label="Name on the card"
            name="name"
            autoComplete="name"
            maxLength={80}
            defaultValue={settings.name}
            onChange={(e) => saveName.run(e.target.value)}
            onBlur={saveName.flush}
          />
        </Card>

        {lockSection}

        <Card
          id="backup"
          title="Keep it from getting lost"
          description="Skillful saves everything in this browser on this device, and nowhere else."
        >
          <ul className="mb-4 space-y-2 text-[0.95rem]">
            <li className="flex gap-2">
              <Icon
                name="check"
                size={20}
                className="mt-0.5 shrink-0 text-ok"
              />
              <span>
                Add it to your home screen (Share, then “Add to Home Screen” on
                iPhone; the ⋮ menu, then “Add to home screen” or “Install” on
                Android). It then opens like an app, works offline, and keeps
                your answers more reliably.
              </span>
            </li>
            <li className="flex gap-2">
              <Icon
                name="check"
                size={20}
                className="mt-0.5 shrink-0 text-ok"
              />
              <span>
                Don’t use a private or incognito window. It forgets everything
                when you close it.
              </span>
            </li>
            <li className="flex gap-2">
              <Icon
                name="check"
                size={20}
                className="mt-0.5 shrink-0 text-ok"
              />
              <span>
                iPhones can clear saved site data if you don’t open the site for
                about a week. Save a copy now and then to keep a file.
              </span>
            </li>
          </ul>
          {persisted === false ? (
            <div className="mb-4 rounded-2xl bg-sunken px-4 py-3 text-sm">
              <p>
                Your browser may clear Skillful’s data if the device runs low on
                space.
              </p>
              <Button
                className="mt-2 min-h-10 text-sm"
                onClick={() => void request()}
              >
                Ask the browser to keep it
              </Button>
            </div>
          ) : persisted ? (
            <p className="mb-4 text-sm text-ok">
              This browser has agreed to keep Skillful’s data.
            </p>
          ) : null}
          <div className="grid gap-3 sm:grid-cols-2">{backupActions}</div>
        </Card>

        <Card
          title="What shows on your card"
          description="Turn off anything your group doesn’t use. Nothing you’ve already entered is deleted."
        >
          <div className="space-y-4">
            {GROUPS.map((group) => (
              <fieldset key={group}>
                <legend className="mb-1 px-2 text-sm font-extrabold tracking-wide text-muted uppercase">
                  {FIELD_GROUP_LABELS[group]}
                </legend>
                {FIELDS.filter((f) => f.group === group && !f.custom).map(
                  (f) => (
                    <ToggleRow
                      key={f.id}
                      label={f.id === 'reviewed' ? 'R column' : f.label}
                      checked={!hiddenFields.has(f.id)}
                      onChange={(show) => toggleField(f.id, show)}
                    />
                  ),
                )}
              </fieldset>
            ))}
            <p className="px-2 text-sm text-muted">
              To track your own urges or actions, name them on the{' '}
              <Link
                to="/week#own"
                className="font-bold text-accent-text underline underline-offset-2"
              >
                Week page
              </Link>
              .
            </p>
          </div>
        </Card>

        <Card
          title="Skills on your card"
          description={`${SKILLS.length - hiddenSkills.size} of ${SKILLS.length} shown.`}
        >
          <div className="space-y-2">
            {MODULES.map((m) => (
              <details key={m} className="group rounded-xl">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between rounded-xl px-2 font-bold hover:bg-sunken [&::-webkit-details-marker]:hidden">
                  {MODULE_NAMES[m]}
                  <Icon
                    name="chevronDown"
                    size={20}
                    className="text-muted transition-transform group-open:rotate-180"
                  />
                </summary>
                {SKILLS.filter((s) => s.module === m).map((s) => (
                  <ToggleRow
                    key={s.id}
                    label={`${s.id}. ${s.name}`}
                    checked={!hiddenSkills.has(s.id)}
                    onChange={(show) => toggleSkill(s.id, show)}
                  />
                ))}
              </details>
            ))}
          </div>
        </Card>

        <Card
          title="Clear all data"
          description="Erase every week, setting and PIN Skillful has saved on this device."
        >
          <Button variant="danger" onClick={() => setConfirmClear(true)}>
            <Icon name="trash" size={20} />
            Clear all data
          </Button>
          <p
            role="status"
            aria-live="polite"
            className="mt-3 text-sm text-muted empty:hidden"
          >
            {cleared ? 'Everything was erased from this device.' : ''}
          </p>
        </Card>

        <Card title="About Skillful">
          <p className="text-[0.95rem] leading-relaxed">
            Skillful is a private DBT diary card. There’s no account and no
            server: your answers never leave this device unless you save a copy
            yourself. It isn’t a medical service, and no one is watching what
            you enter.
          </p>
        </Card>
      </div>

      <Sheet
        open={confirmClear}
        onClose={() => setConfirmClear(false)}
        title="Clear all data?"
      >
        <p className="mb-4">
          This permanently erases all your weeks, settings and your PIN from
          this device. It can’t be undone. Save a copy first if you might want
          it back.
        </p>
        <div className="flex gap-3">
          <Button className="flex-1" onClick={() => setConfirmClear(false)}>
            Keep my data
          </Button>
          <Button
            variant="danger"
            className="flex-1"
            onClick={() => {
              diaryStore.clearAll();
              // Let other parts of the app (like the PIN lock) re-read storage.
              window.dispatchEvent(new StorageEvent('storage', { key: null }));
              setConfirmClear(false);
              setCleared(true);
            }}
          >
            Erase everything
          </Button>
        </div>
      </Sheet>
    </>
  );
}
