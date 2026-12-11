import { act, renderHook } from '@testing-library/react';
import { useDebouncedCallback } from './useDebouncedCallback';

describe('useDebouncedCallback', () => {
  it('runs once after the delay with the latest value', () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const { result } = renderHook(() => useDebouncedCallback(fn, 400));
    act(() => {
      result.current.run('a');
      result.current.run('ab');
    });
    expect(fn).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(400));
    expect(fn).toHaveBeenCalledExactlyOnceWith('ab');
    vi.useRealTimers();
  });

  it('flushes pending work when the page is hidden or unmounted', () => {
    const fn = vi.fn();
    const { result, unmount } = renderHook(() => useDebouncedCallback(fn, 400));
    act(() => result.current.run('x'));
    window.dispatchEvent(new Event('pagehide'));
    expect(fn).toHaveBeenCalledWith('x');
    act(() => result.current.run('y'));
    unmount();
    expect(fn).toHaveBeenLastCalledWith('y');
  });
});
