import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { lockStore } from '../hooks/useLock';
import { setPin } from '../utils/pin';
import { LockGate } from './LockGate';

describe('LockGate', () => {
  beforeEach(() => {
    localStorage.clear();
    lockStore.refresh();
    lockStore.unlock();
  });

  it('shows the app when no PIN is set', () => {
    render(<LockGate>secret card</LockGate>);
    expect(screen.getByText('secret card')).toBeInTheDocument();
  });

  it('asks for the PIN and unlocks with the right one', async () => {
    await setPin('2468');
    act(() => {
      lockStore.refresh();
      lockStore.lock();
    });
    const user = userEvent.setup();
    render(<LockGate>secret card</LockGate>);
    expect(screen.queryByText('secret card')).not.toBeInTheDocument();

    for (const d of '1111')
      await user.click(screen.getByRole('button', { name: d }));
    await user.click(screen.getByRole('button', { name: 'Unlock' }));
    expect(await screen.findByText(/didn’t match/)).toHaveAttribute(
      'role',
      'alert',
    );

    for (const d of '2468')
      await user.click(screen.getByRole('button', { name: d }));
    await user.click(screen.getByRole('button', { name: 'Unlock' }));
    expect(await screen.findByText('secret card')).toBeInTheDocument();
  });
});
