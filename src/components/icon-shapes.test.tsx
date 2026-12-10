import { render } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { ICON_NAMES, ICON_SHAPES } from './icon-shapes';

describe('icon shapes', () => {
  it('ships the 20 duotone icons', () => {
    expect(ICON_NAMES).toHaveLength(20);
  });

  it.each(ICON_NAMES)('has a drawing for %s', (name) => {
    const { container } = render(<svg>{ICON_SHAPES[name]}</svg>);
    expect(container.firstElementChild?.childElementCount).toBeGreaterThan(0);
  });
});
