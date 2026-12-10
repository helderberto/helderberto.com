import { render, screen } from '@/lib/testing-library';
import { EmptyState } from './empty-state';

describe('EmptyState', () => {
  it('shows the default message', () => {
    render(<EmptyState />);
    expect(screen.getByText('No posts found')).toBeInTheDocument();
  });

  it('shows a custom message', () => {
    render(<EmptyState message="Nothing here" />);
    expect(screen.getByText('Nothing here')).toBeInTheDocument();
  });
});
