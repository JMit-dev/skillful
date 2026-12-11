import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { diaryStore } from '@/shared/utils/diaryStore';
import { routes } from './router';

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={router} />);
}

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    diaryStore.reload();
  });

  it('opens on today’s card', () => {
    renderAt('/');
    expect(
      screen.getByRole('heading', { level: 1, name: /^How was \w+day\?$/ }),
    ).toBeInTheDocument();
  });

  it('saves a rating and clears it when tapped again', async () => {
    const user = userEvent.setup();
    renderAt('/day/2026-12-10');
    const sadness = screen.getByRole('group', { name: /Sadness/ });
    const four = Array.from(sadness.querySelectorAll('button')).find(
      (b) => b.getAttribute('aria-label') === '4, Very strong',
    )!;
    await user.click(four);
    expect(four).toHaveAttribute('aria-pressed', 'true');
    expect(diaryStore.getWeek('2026-12-07').days.thu?.sadness).toBe(4);
    await user.click(four);
    expect(diaryStore.getWeek('2026-12-07').days.thu).toBeUndefined();
  });

  it('marks skills practiced', async () => {
    const user = userEvent.setup();
    renderAt('/day/2026-12-10');
    await user.click(screen.getByRole('button', { name: /13\s*TIPP/ }));
    expect(diaryStore.getWeek('2026-12-07').days.thu?.skills).toEqual([13]);
  });

  it('shows a not-found page for unknown routes', () => {
    renderAt('/nope');
    expect(
      screen.getByRole('heading', { name: /doesn’t exist/ }),
    ).toBeInTheDocument();
  });
});
