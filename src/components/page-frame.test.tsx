import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { PageFrame } from './page-frame';

describe('PageFrame', () => {
  it('renders its children', () => {
    render(<PageFrame>Body</PageFrame>);

    expect(screen.getByText('Body')).toBeInTheDocument();
  });

  it('draws no corners by default', () => {
    render(<PageFrame>Body</PageFrame>);

    expect(screen.queryByText('+')).not.toBeInTheDocument();
  });

  it('draws two decorative corners on request', () => {
    render(<PageFrame corners>Body</PageFrame>);

    const corners = screen.getAllByText('+');
    expect(corners).toHaveLength(2);
    corners.forEach((corner) => expect(corner).toHaveAttribute('aria-hidden', 'true'));
  });

  it('adds a custom class next to the frame class', () => {
    render(<PageFrame className="extra">Body</PageFrame>);

    expect(screen.getByText('Body')).toHaveClass('extra');
  });
});
