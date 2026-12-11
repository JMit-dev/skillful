import { useSyncExternalStore } from 'react';
import { getLock } from '../utils/pin';

/** Re-lock after the app has been in the background this long. */
const RELOCK_AFTER_MS = 60_000;

type LockState = { enabled: boolean; locked: boolean };

const listeners = new Set<() => void>();
let state: LockState = {
  enabled: getLock() !== null,
  locked: getLock() !== null,
};
let hiddenAt: number | null = null;

function set(next: Partial<LockState>) {
  state = { ...state, ...next };
  for (const l of listeners) l();
}

export const lockStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  get: () => state,
  unlock: () => set({ locked: false }),
  lock: () => set({ locked: state.enabled }),
  /** Call after the PIN was set or removed. */
  refresh: () => {
    const enabled = getLock() !== null;
    set({ enabled, locked: state.locked && enabled });
  },
};

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') hiddenAt = Date.now();
    else if (hiddenAt !== null && Date.now() - hiddenAt > RELOCK_AFTER_MS) {
      lockStore.lock();
    }
  });
  window.addEventListener('storage', (e) => {
    if (e.key === null || e.key.endsWith(':lock')) lockStore.refresh();
  });
}

export function useLock(): LockState {
  return useSyncExternalStore(
    lockStore.subscribe,
    lockStore.get,
    lockStore.get,
  );
}
