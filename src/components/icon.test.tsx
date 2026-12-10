import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { Icon } from './icon';
import { ICON_NAMES } from './icon-shapes';

describe('Icon', () => {
  it('is hidden from assistive tech by default', () => {
    render(<Icon name="home" />);
    expect(screen.getByRole('img', { hidden: true })).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('exposes an accessible name when labelled', () => {
    render(<Icon name="search" label="Search posts" />);
    const icon = screen.getByRole('img', { name: 'Search posts' });
    expect(icon).not.toHaveAttribute('aria-hidden');
  });

  it('draws on the 24 grid', () => {
    render(<Icon name="arrow" />);
    expect(screen.getByRole('img', { hidden: true })).toHaveAttribute('viewBox', '0 0 24 24');
  });

  it('defaults to 1.5rem and accepts a size in rem', () => {
    const { rerender } = render(<Icon name="arrow" />);
    expect(screen.getByRole('img', { hidden: true })).toHaveStyle({
      width: '1.5rem',
      height: '1.5rem',
    });
    rerender(<Icon name="arrow" size={1.25} />);
    expect(screen.getByRole('img', { hidden: true })).toHaveStyle({
      width: '1.25rem',
      height: '1.25rem',
    });
  });

  it.each(ICON_NAMES)('draws %s', (name) => {
    render(<Icon name={name} label={name} />);
    expect(screen.getByRole('img', { name })).toBeInTheDocument();
  });
});
