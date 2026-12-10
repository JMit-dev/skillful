// Type-safe localStorage wrapper. Reads are validated with a Zod schema so
// corrupted or hand-edited data never reaches the app.
import type { z } from 'zod';

type StorageValue = string | number | boolean | object | null;

function hasStorage(): boolean {
  try {
    return typeof window !== 'undefined' && !!window.localStorage;
  } catch {
    return false;
  }
}

export const storage = {
  get<S extends z.ZodType>(key: string, schema: S): z.infer<S> | null {
    if (!hasStorage()) return null;
    try {
      const item = window.localStorage.getItem(key);
      if (item === null) return null;
      const result = schema.safeParse(JSON.parse(item));
      return result.success ? result.data : null;
    } catch {
      return null;
    }
  },

  set(key: string, value: StorageValue): boolean {
    if (!hasStorage()) return false;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },

  remove(key: string): void {
    if (!hasStorage()) return;
    try {
      window.localStorage.removeItem(key);
    } catch {
      // ignore
    }
  },

  keys(prefix = ''): string[] {
    if (!hasStorage()) return [];
    const out: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key !== null && key.startsWith(prefix)) out.push(key);
    }
    return out;
  },

  clear(prefix: string): void {
    for (const key = storage.keys(prefix); key.length > 0;) {
      storage.remove(key.pop()!);
    }
  },
};
