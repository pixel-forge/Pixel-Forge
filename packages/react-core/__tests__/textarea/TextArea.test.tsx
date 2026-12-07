import { render, screen } from '@testing-library/react';
import { TextArea } from '../../src/TextArea';

describe('TextArea', () => {
  it('renders a textarea and keeps extra classes', () => {
    render(<TextArea aria-label="Notes" className="extra" />);

    const area = screen.getByRole('textbox', { name: 'Notes' });
    expect(area.tagName).toBe('TEXTAREA');
    expect(area.className).toBe('pf-textarea extra');
  });
});
