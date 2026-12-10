import { act, renderHook } from '@testing-library/react';
import { diaryStore } from '@/shared/utils/diaryStore';
import { useWeek } from './useDiary';

describe('useWeek', () => {
  beforeEach(() => {
    localStorage.clear();
    diaryStore.reload();
  });

  it('updates when the store changes', () => {
    const { result } = renderHook(() => useWeek('2026-12-07'));
    expect(result.current.days.mon).toBeUndefined();
    act(() => diaryStore.updateDay('2026-12-07', 'mon', { joy: 2 }));
    expect(result.current.days.mon).toEqual({ joy: 2 });
  });
});
