import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { toIsoDate, weekStartOf } from '@/shared/utils/dates';
import { diaryStore } from '@/shared/utils/diaryStore';
import { HistoryPage } from './HistoryPage';

function renderHistory() {
  const router = createMemoryRouter(
    [{ path: '/history', Component: HistoryPage }],
    {
      initialEntries: ['/history'],
    },
  );
  return render(<RouterProvider router={router} />);
}

describe('HistoryPage', () => {
  beforeEach(() => {
    localStorage.clear();
    diaryStore.reload();
  });

  it('shows a friendly empty state', () => {
    renderHistory();
    expect(screen.getByText('Nothing to show yet.')).toBeInTheDocument();
  });

  it('charts recorded days and lists past weeks', async () => {
    const start = weekStartOf(toIsoDate(new Date()));
    diaryStore.updateDay(start, 'mon', {
      sadness: 3,
      skills: [13],
      skillUse: 5,
    });
    renderHistory();
    expect(
      screen.getByRole('group', { name: /^Sadness, 1 days recorded/ }),
    ).toBeInTheDocument();
    expect(screen.getByText('Past weeks')).toBeInTheDocument();
    await userEvent
      .setup()
      .click(screen.getByRole('button', { name: 'Skills' }));
    expect(screen.getByText('Most practiced')).toBeInTheDocument();
    expect(screen.getByText('TIPP')).toBeInTheDocument();
  });
});
