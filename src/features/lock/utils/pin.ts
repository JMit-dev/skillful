// The PIN is a privacy screen, not encryption: diary data itself is stored
// unencrypted. We only keep a salted PBKDF2 hash so the PIN can't be read back.
import { LockSchema, type Lock } from '@/shared/types/diary';
import { KEY_PREFIX } from '@/shared/utils/diaryStore';
import { storage } from '@/shared/utils/storage';

export const LOCK_KEY = `${KEY_PREFIX}lock`;
export const PIN_LENGTH = { min: 4, max: 8 };
const ITERATIONS = 150_000;

const toHex = (buf: ArrayBuffer) =>
  Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join(
    '',
  );

const fromHex = (hex: string) =>
  new Uint8Array(hex.match(/.{2}/g)?.map((b) => parseInt(b, 16)) ?? []);

async function derive(pin: string, saltHex: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(pin),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt: fromHex(saltHex),
      iterations: ITERATIONS,
    },
    key,
    256,
  );
  return toHex(bits);
}

export function isValidPin(pin: string): boolean {
  return /^\d{4,8}$/.test(pin);
}

export function getLock(): Lock | null {
  return storage.get(LOCK_KEY, LockSchema);
}

export async function setPin(pin: string): Promise<void> {
  if (!isValidPin(pin)) throw new Error('PIN must be 4 to 8 digits');
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)).buffer);
  storage.set(LOCK_KEY, { salt, hash: await derive(pin, salt) });
}

export async function checkPin(pin: string): Promise<boolean> {
  const lock = getLock();
  if (!lock) return true;
  const hash = await derive(pin, lock.salt);
  // Constant-time-ish compare; timing isn't a real threat here, but it's free.
  let diff = hash.length ^ lock.hash.length;
  for (let i = 0; i < hash.length; i++)
    diff |= hash.charCodeAt(i) ^ (lock.hash.charCodeAt(i) || 0);
  return diff === 0;
}

export function removePin(): void {
  storage.remove(LOCK_KEY);
}
