import { useSyncExternalStore } from 'react';
import { diaryStore, type DiarySnapshot } from '@/shared/utils/diaryStore';
import type { Settings, Week } from '@/shared/types/diary';

export function useDiary(): DiarySnapshot {
  return useSyncExternalStore(
    diaryStore.subscribe,
    diaryStore.getSnapshot,
    diaryStore.getSnapshot,
  );
}

/** A week (stored or empty). Re-renders when any diary data changes. */
export function useWeek(start: string): Week {
  const { weeks } = useDiary();
  return weeks[start] ?? diaryStore.getWeek(start);
}

export function useSettings(): Settings {
  return useDiary().settings;
}
