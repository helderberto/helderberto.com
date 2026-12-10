import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { Facts } from './facts';

const facts = [
  { value: '15+', label: 'years building for the web' },
  { value: '36', label: 'posts since 2019' },
];

describe('Facts', () => {
  it('renders each value with its label', () => {
    render(<Facts facts={facts} />);

    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(facts.length);
    expect(items[0]).toHaveTextContent('15+years building for the web');
    expect(items[1]).toHaveTextContent('36posts since 2019');
  });

  it('labels the list', () => {
    render(<Facts facts={facts} />);

    expect(screen.getByRole('list', { name: 'Facts' })).toBeInTheDocument();
  });
});
