import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { diaryStore } from '@/shared/utils/diaryStore';
import { RestoreButton } from './RestoreButton';

describe('RestoreButton', () => {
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

  const upload = async (contents: string) => {
    const user = userEvent.setup();
    render(<RestoreButton />);
    const input = document.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;
    await user.upload(
      input,
      new File([contents], 'backup.json', { type: 'application/json' }),
    );
    return user;
  };

  it('restores a group site backup after confirming', async () => {
    const user = await upload(
      JSON.stringify({
        kind: 'dbt-diary-card',
        data: { 'dbtm-diary:2026-12-07': { days: { '3': { sadness: 4 } } } },
      }),
    );
    expect(
      await screen.findByText(/backup from your group’s diary card site/),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Restore' }));
    expect(diaryStore.getWeek('2026-12-07').days.thu?.sadness).toBe(4);
    expect(screen.getByRole('status')).toHaveTextContent('Restored 1 week.');
  });

  it('explains when a file is not a backup', async () => {
    await upload('hello');
    expect(await screen.findByRole('status')).toHaveTextContent(
      /isn’t a backup/,
    );
  });
});
