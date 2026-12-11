import { useEffect, useMemo, useRef } from 'react';

/**
 * Returns a debounced version of `callback` plus `flush` to run it now.
 * The latest callback is always used, so callers needn't memoize it.
 */
export function useDebouncedCallback<A extends unknown[]>(
  callback: (...args: A) => void,
  delay = 400,
) {
  const latest = useRef(callback);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pending = useRef<A | null>(null);

  useEffect(() => {
    latest.current = callback;
  });

  const api = useMemo(() => {
    const flush = () => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = null;
      if (pending.current) {
        const args = pending.current;
        pending.current = null;
        latest.current(...args);
      }
    };
    const run = (...args: A) => {
      pending.current = args;
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(flush, delay);
    };
    return { run, flush };
  }, [delay]);

  // Save pending text when leaving the screen or closing the app.
  useEffect(() => {
    window.addEventListener('pagehide', api.flush);
    return () => {
      window.removeEventListener('pagehide', api.flush);
      api.flush();
    };
  }, [api]);

  return api;
}
