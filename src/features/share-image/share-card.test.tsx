import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { ShareCard } from './share-card';
import { SHARE_SIZE, TITLE_MIN_SIZE } from './share-tokens';

describe('ShareCard', () => {
  it('renders the wordmark, eyebrow, title and domain', () => {
    render(<ShareCard eyebrow="post" title="Hello" />);

    expect(screen.getByText('helderberto')).toBeInTheDocument();
    expect(screen.getByText('post')).toBeInTheDocument();
    expect(screen.getByText('Hello')).toBeInTheDocument();
    expect(screen.getByText('helderberto.com')).toBeInTheDocument();
  });

  it('draws the four corner marks', () => {
    render(<ShareCard eyebrow="post" title="Hello" />);

    expect(screen.getAllByText('+')).toHaveLength(4);
  });

  it('fills the share size', () => {
    render(<ShareCard eyebrow="post" title="Hello" />);

    expect(screen.getByText('Hello').parentElement?.parentElement).toHaveStyle({
      width: `${SHARE_SIZE.width}px`,
      height: `${SHARE_SIZE.height}px`,
    });
  });

  it('sizes the title by its length', () => {
    render(<ShareCard eyebrow="post" title={'a'.repeat(100)} />);

    expect(screen.getByText('a'.repeat(100))).toHaveStyle({ fontSize: `${TITLE_MIN_SIZE}px` });
  });

  it('shows the meta line only when given', () => {
    const { rerender } = render(<ShareCard eyebrow="post" title="Hello" />);

    expect(screen.queryByText('Apr 9, 2026')).not.toBeInTheDocument();

    rerender(<ShareCard eyebrow="post" title="Hello" meta="Apr 9, 2026" />);

    expect(screen.getByText('Apr 9, 2026')).toBeInTheDocument();
  });

  it('shows the lede only when given', () => {
    const { rerender } = render(<ShareCard eyebrow="home" title="Hello" />);

    expect(screen.queryByText('A lede.')).not.toBeInTheDocument();

    rerender(<ShareCard eyebrow="home" title="Hello" lede="A lede." />);

    expect(screen.getByText('A lede.')).toBeInTheDocument();
  });
});
