import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { diaryStore } from '@/shared/utils/diaryStore';
import { SettingsPage } from './SettingsPage';

function renderSettings() {
  const router = createMemoryRouter([{ path: '/', Component: SettingsPage }]);
  return render(<RouterProvider router={router} />);
}

describe('SettingsPage', () => {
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

  it('hides a field from the card', async () => {
    renderSettings();
    await userEvent.setup().click(screen.getByRole('switch', { name: 'Love' }));
    expect(diaryStore.getSnapshot().settings.hiddenFields).toEqual(['love']);
  });

  it('changes the theme', async () => {
    renderSettings();
    await userEvent.setup().click(screen.getByRole('button', { name: 'Dark' }));
    expect(diaryStore.getSnapshot().settings.theme).toBe('dark');
  });

  it('clears all data only after confirming', async () => {
    diaryStore.updateDay('2026-12-07', 'mon', { joy: 3 });
    const user = userEvent.setup();
    renderSettings();
    await user.click(screen.getByRole('button', { name: 'Clear all data' }));
    expect(diaryStore.getSnapshot().weeks['2026-12-07']).toBeDefined();
    await user.click(screen.getByRole('button', { name: 'Erase everything' }));
    expect(diaryStore.getSnapshot().weeks).toEqual({});
  });
});
