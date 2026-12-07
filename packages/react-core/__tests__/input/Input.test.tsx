import { render, screen } from '@testing-library/react';
import { Input } from '../../src/Input';

describe('Input', () => {
  it('renders a text input and keeps extra classes', () => {
    render(<Input aria-label="Name" className="extra" />);

    const input = screen.getByRole('textbox', { name: 'Name' });
    expect(input.tagName).toBe('INPUT');
    expect(input.className).toBe('pf-input extra');
  });

  it.each([
    ['Email', 'email', 'email'],
    ['Password', 'password', null],
    ['Search', 'search', null],
    ['Tel', 'tel', 'tel'],
    ['URL', 'url', 'url'],
    ['Number', 'number', null],
  ] as const)('%s sets type and autocomplete', (shortcut, type, autoComplete) => {
    const Field = Input[shortcut];
    render(<Field aria-label="Field" />);

    const input = screen.getByLabelText('Field');
    expect(input).toHaveProperty('type', type);
    expect(input.getAttribute('autocomplete')).toBe(autoComplete);
  });

  it('lets caller props replace shortcut defaults', () => {
    render(<Input.Email aria-label="Work email" type="text" autoComplete="off" />);

    const input = screen.getByRole('textbox', { name: 'Work email' });
    expect(input).toHaveProperty('type', 'text');
    expect(input.getAttribute('autocomplete')).toBe('off');
  });
});
