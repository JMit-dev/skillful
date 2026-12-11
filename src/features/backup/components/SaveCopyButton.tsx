import { useState } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { Icon } from '@/shared/components/ui/Icon';
import { diaryStore } from '@/shared/utils/diaryStore';
import { buildExport, downloadJson, exportFileName } from '../utils/exportData';

export function SaveCopyButton({ block }: { block?: boolean }) {
  const [saved, setSaved] = useState(false);
  const save = () => {
    const now = new Date();
    downloadJson(
      buildExport(diaryStore.getSnapshot(), now),
      exportFileName(now),
    );
    setSaved(true);
  };
  return (
    <div className={block ? 'w-full' : undefined}>
      <Button block={block} onClick={save}>
        <Icon name="download" size={20} />
        Save a copy
      </Button>
      <p
        role="status"
        aria-live="polite"
        className="mt-2 text-sm text-muted empty:hidden"
      >
        {saved ? 'Saved a backup file to your downloads.' : ''}
      </p>
    </div>
  );
}
