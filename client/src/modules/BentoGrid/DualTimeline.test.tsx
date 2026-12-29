import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import DualTimeline from './DualTimeline';

const content = {
  left: [{ year: '2019', label: 'A professional entry', detail: 'Left detail' }],
  right: [{ year: '2019', label: 'A personal entry', detail: 'Right detail' }],
};

describe('DualTimeline alignment', () => {
  it('right-aligns wrapped text on the professional side only', () => {
    render(<DualTimeline content={content} />);
    expect(screen.getByText('A professional entry').closest('.text-right')).not.toBeNull();
    expect(screen.getByText('Left detail').closest('.text-right')).not.toBeNull();
    expect(screen.getByText('A personal entry').closest('.text-right')).toBeNull();
  });

  it('keeps both columns equal so long words cannot push the year off the center line', () => {
    render(<DualTimeline content={content} />);
    const row = screen.getByText('2019').closest('.grid');
    expect(row?.className).toContain('grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)]');
  });
});
