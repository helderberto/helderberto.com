import { render } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { StarIcon } from './star-icon';

describe('StarIcon', () => {
  it('is decorative', () => {
    const { baseElement } = render(<StarIcon />);

    expect(baseElement.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });
});
