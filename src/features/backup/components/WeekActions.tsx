import { useState } from 'react';
import { Link } from 'react-router';
import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';
import { Icon } from '@/shared/components/ui/Icon';
import { Sheet } from '@/shared/components/ui/Sheet';
import { useDiary } from '@/shared/hooks/useDiary';
import { formatWeekRange } from '@/shared/utils/dates';
import { diaryStore } from '@/shared/utils/diaryStore';
import { RestoreButton } from './RestoreButton';
import { SaveCopyButton } from './SaveCopyButton';

export function WeekActions({ start }: { start: string }) {
  const [confirming, setConfirming] = useState(false);
  const { weeks } = useDiary();
  const hasData = start in weeks;
  return (
    <Card
      title="Print, save or restore"
      description="Your card lives only on this device. Save a copy now and then so it can’t get lost."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Link
          to={`/print/${start}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 font-bold text-accent-ink hover:bg-accent-hover"
        >
          <Icon name="print" size={20} />
          Print or save as PDF
        </Link>
        <SaveCopyButton block />
        <RestoreButton block />
        <Button
          variant="danger"
          block
          disabled={!hasData}
          onClick={() => setConfirming(true)}
        >
          <Icon name="trash" size={20} />
          Clear this week
        </Button>
      </div>
      <Sheet
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Clear this week?"
      >
        <p className="mb-4">
          This erases everything you entered for the week of{' '}
          {formatWeekRange(start)} on this device. It can’t be undone unless you
          saved a copy.
        </p>
        <div className="flex gap-3">
          <Button className="flex-1" onClick={() => setConfirming(false)}>
            Keep it
          </Button>
          <Button
            variant="danger"
            className="flex-1"
            onClick={() => {
              diaryStore.clearWeek(start);
              setConfirming(false);
            }}
          >
            Clear this week
          </Button>
        </div>
      </Sheet>
    </Card>
  );
}
