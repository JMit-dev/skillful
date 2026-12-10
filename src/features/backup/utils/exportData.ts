import {
  EXPORT_APP,
  EXPORT_VERSION,
  type ExportFile,
} from '@/shared/types/diary';
import type { DiarySnapshot } from '@/shared/utils/diaryStore';
import { toIsoDate } from '@/shared/utils/dates';

export function buildExport(
  snapshot: DiarySnapshot,
  now = new Date(),
): ExportFile {
  const weeks = Object.values(snapshot.weeks).sort((a, b) =>
    a.start.localeCompare(b.start),
  );
  return {
    app: EXPORT_APP,
    version: EXPORT_VERSION,
    exportedAt: now.toISOString(),
    weeks,
    settings: snapshot.settings,
  };
}

export function exportFileName(now = new Date()): string {
  return `skillful-backup-${toIsoDate(now)}.json`;
}

/** Trigger a download of the backup. Nothing is uploaded anywhere. */
export function downloadJson(data: unknown, fileName: string) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
