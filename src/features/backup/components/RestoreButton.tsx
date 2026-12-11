import { useRef, useState } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { Icon } from '@/shared/components/ui/Icon';
import { Sheet } from '@/shared/components/ui/Sheet';
import { formatWeekRange } from '@/shared/utils/dates';
import { applyImport, findConflicts } from '../utils/applyImport';
import { parseBackup, type ImportResult } from '../utils/importData';

type Ready = Extract<ImportResult, { ok: true }>;

export function RestoreButton({ block }: { block?: boolean }) {
  const input = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<Ready | null>(null);
  const [message, setMessage] = useState('');

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    setMessage('');
    const result = parseBackup(await file.text());
    if (input.current) input.current.value = '';
    if (result.ok) setPending(result);
    else setMessage(result.error);
  };

  const conflicts = pending ? findConflicts(pending.weeks) : [];
  const weeks = pending?.weeks ?? [];

  const confirm = () => {
    if (!pending) return;
    const written = applyImport(pending);
    setPending(null);
    setMessage(
      written === weeks.length
        ? `Restored ${written} ${written === 1 ? 'week' : 'weeks'}.`
        : `Restored ${written} of ${weeks.length} weeks. This device may be out of space.`,
    );
  };

  return (
    <div className={block ? 'w-full' : undefined}>
      <input
        ref={input}
        type="file"
        accept="application/json,.json"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(e) => onFile(e.target.files?.[0])}
      />
      <Button block={block} onClick={() => input.current?.click()}>
        <Icon name="upload" size={20} />
        Restore a copy
      </Button>
      <p role="status" aria-live="polite" className="mt-2 text-sm empty:hidden">
        {message}
      </p>

      <Sheet
        open={pending !== null}
        onClose={() => setPending(null)}
        title="Restore this backup?"
      >
        <div className="space-y-4">
          <p>
            {pending?.source === 'group-site'
              ? 'This is a backup from your group’s diary card site. '
              : ''}
            It has{' '}
            <strong className="tabular-nums">
              {weeks.length} {weeks.length === 1 ? 'week' : 'weeks'}
            </strong>
            {weeks.length > 0 ? (
              <>
                , from {formatWeekRange(weeks[0]!.start)}
                {weeks.length > 1
                  ? ` to ${formatWeekRange(weeks[weeks.length - 1]!.start)}`
                  : ''}
              </>
            ) : null}
            .
          </p>
          {conflicts.length > 0 ? (
            <p className="rounded-2xl bg-danger-soft px-4 py-3 text-danger">
              {conflicts.length} {conflicts.length === 1 ? 'week' : 'weeks'}{' '}
              already on this device will be replaced with the backup’s version.
            </p>
          ) : (
            <p className="text-muted">
              Nothing on this device will be overwritten.
            </p>
          )}
          {pending && pending.skipped > 0 ? (
            <p className="text-sm text-muted">
              {pending.skipped} {pending.skipped === 1 ? 'answer' : 'answers'}{' '}
              couldn’t be read and will be left out.
            </p>
          ) : null}
          <div className="flex gap-3">
            <Button className="flex-1" onClick={() => setPending(null)}>
              Cancel
            </Button>
            <Button variant="primary" className="flex-1" onClick={confirm}>
              Restore
            </Button>
          </div>
        </div>
      </Sheet>
    </div>
  );
}
