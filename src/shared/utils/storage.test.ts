import { z } from 'zod';
import { storage } from './storage';

const Num = z.number();

describe('storage', () => {
  it('returns null for a missing key', () => {
    expect(storage.get('missing', Num)).toBeNull();
  });

  it('round-trips a valid value', () => {
    storage.set('n', 42);
    expect(storage.get('n', Num)).toBe(42);
  });

  it('returns null when stored data fails validation', () => {
    localStorage.setItem('n', JSON.stringify('not a number'));
    expect(storage.get('n', Num)).toBeNull();
  });

  it('returns null for malformed JSON', () => {
    localStorage.setItem('n', '{oops');
    expect(storage.get('n', Num)).toBeNull();
  });

  it('lists and clears keys by prefix', () => {
    storage.set('app:a', 1);
    storage.set('app:b', 2);
    storage.set('other', 3);
    expect(storage.keys('app:').sort()).toEqual(['app:a', 'app:b']);
    storage.clear('app:');
    expect(storage.keys('app:')).toEqual([]);
    expect(storage.get('other', Num)).toBe(3);
  });
});
