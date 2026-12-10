import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync(
  join(process.cwd(), 'src/features/markdown/code-block.module.css'),
  'utf8',
);

describe('copy button morph', () => {
  it('swaps the label for the check while copied', () => {
    expect(css).toMatch(/\[data-copied='true'\] \.copyLabel \{\s*opacity: 0/);
    expect(css).toMatch(/\[data-copied='true'\] \.copyCheck \{\s*opacity: 1/);
  });

  it('only animates when motion is allowed, with tokens', () => {
    expect(css).toMatch(
      /prefers-reduced-motion: no-preference\) \{[\s\S]*var\(--duration-fast\) var\(--ease-standard\)/,
    );
  });
});
