import { act } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '../../src/Button';

describe('Button', () => {
  it('shows in-progress and then success while an action promise settles', async () => {
    const user = userEvent.setup();
    let release: () => void = () => undefined;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });

    render(
      <Button
        variant="primary"
        phaseRenderer={{ onSuccess: () => 'Saved' }}
        onClick={() => gate}
      >
        Save
      </Button>,
    );

    await user.click(screen.getByRole('button', { name: 'Save' }));
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button.dataset['phase']).toBe('in-progress');
    expect(button.querySelector('.pf-button__loader')).not.toBeNull();

    await act(async () => {
      release();
    });
    await vi.waitFor(() => {
      expect(button.dataset['phase']).toBe('success');
    });
  });
});
