import { RestoreButton, SaveCopyButton } from '@/features/backup';
import { LockSettings } from '@/features/lock';
import { SettingsPage } from '@/features/settings';

export function SettingsRoute() {
  return (
    <SettingsPage
      lockSection={<LockSettings />}
      backupActions={
        <>
          <SaveCopyButton block />
          <RestoreButton block />
        </>
      }
    />
  );
}
