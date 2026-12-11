import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { diaryStore } from '@/shared/utils/diaryStore';
import { WeekPage } from './WeekPage';

function renderWeek() {
  const router = createMemoryRouter(
    [{ path: '/week/:start', Component: WeekPage }],
    { initialEntries: ['/week/2026-12-07'] },
  );
  return render(<RouterProvider router={router} />);
}

describe('WeekPage', () => {
  beforeEach(() => {
    localStorage.clear();
    diaryStore.reload();
    HTMLDialogElement.prototype.showModal ??= function (
      this: HTMLDialogElement,
    ) {
      this.setAttribute('open', '');
    };
    HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
      this.removeAttribute('open');
    };
  });

  it('shows saved values in the grid', () => {
    diaryStore.updateDay('2026-12-07', 'thu', { sadness: 4 });
    renderWeek();
    expect(
      screen.getByRole('button', { name: 'Sadness, Thursday: 4. Edit' }),
    ).toBeInTheDocument();
  });

  it('edits a cell from the grid', async () => {
    const user = userEvent.setup();
    renderWeek();
    await user.click(
      screen.getByRole('button', { name: 'Anger, Tuesday: empty. Edit' }),
    );
    const dialog = screen.getByRole('dialog');
    await user.click(
      within(dialog).getByRole('button', { name: '3, Rather strong' }),
    );
    expect(diaryStore.getWeek('2026-12-07').days.tue?.anger).toBe(3);
    expect(
      screen.getByRole('button', {
        name: 'Anger, Tuesday: 3. Edit',
        hidden: true,
      }),
    ).toBeInTheDocument();
  });

  it('toggles a skill in the skills grid', async () => {
    const user = userEvent.setup();
    renderWeek();
    await user.click(screen.getByRole('button', { name: 'Show all 31' }));
    await user.click(screen.getByRole('button', { name: 'TIPP, Friday' }));
    expect(diaryStore.getWeek('2026-12-07').days.fri?.skills).toEqual([13]);
  });

  it('counts how often the card was filled out', () => {
    diaryStore.updateDay('2026-12-07', 'mon', { joy: 1 });
    diaryStore.updateDay('2026-12-07', 'tue', { joy: 1 });
    renderWeek();
    expect(screen.getByText('2–3 times')).toBeInTheDocument();
  });
});
