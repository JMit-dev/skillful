import {
  checkPin,
  getLock,
  isValidPin,
  LOCK_KEY,
  removePin,
  setPin,
} from './pin';

describe('pin', () => {
  beforeEach(() => localStorage.clear());

  it('validates PIN format', () => {
    expect(isValidPin('1234')).toBe(true);
    expect(isValidPin('12345678')).toBe(true);
    expect(isValidPin('123')).toBe(false);
    expect(isValidPin('12a4')).toBe(false);
  });

  it('stores only a salted hash and checks the PIN', async () => {
    await setPin('2468');
    const raw = localStorage.getItem(LOCK_KEY)!;
    expect(raw).not.toContain('2468');
    expect(await checkPin('2468')).toBe(true);
    expect(await checkPin('1357')).toBe(false);
  });

  it('removes the PIN', async () => {
    await setPin('2468');
    removePin();
    expect(getLock()).toBeNull();
    expect(await checkPin('anything')).toBe(true);
  });
});
