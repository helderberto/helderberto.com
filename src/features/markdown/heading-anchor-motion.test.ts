import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync(
  join(process.cwd(), 'src/features/markdown/heading-anchor.module.css'),
  'utf8',
);

describe('heading anchor motion', () => {
  it('fades the # with the fast token', () => {
    expect(css).toMatch(/transition:\s*opacity var\(--duration-fast\) var\(--ease-standard\)/);
  });

  it('shows the # on heading hover and on keyboard focus within', () => {
    expect(css).toMatch(
      /\.heading:hover \.anchor::after,\s*\.heading:has\(:focus-visible\) \.anchor::after/,
    );
  });

  it('turns the fade off under reduced motion', () => {
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
  });
});
