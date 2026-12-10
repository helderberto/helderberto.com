import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const read = (name: string) =>
  readFileSync(join(process.cwd(), 'src/features/posts', name), 'utf8');

describe('row underline', () => {
  const css = read('row-underline.module.css');

  it('draws a brand gradient line on hover and on focus', () => {
    expect(css).toContain('linear-gradient(90deg, var(--brand), var(--brand-2))');
    expect(css).toMatch(/:hover[\s\S]*:focus-visible/);
    expect(css).toContain('scaleX(0)');
    expect(css).toContain('scaleX(1)');
  });

  it('animates the transform only, with tokens', () => {
    expect(css).toMatch(/transition:\s*transform var\(--duration-slide\) var\(--ease-out\)/);
  });

  it('turns off under reduced motion', () => {
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
  });

  it.each(['writing-list.module.css', 'post-row.module.css'])('is composed into %s', (name) => {
    expect(read(name)).toContain("composes: underline from './row-underline.module.css'");
  });
});

describe('writing list arrow', () => {
  it('nudges forward on focus as well as hover', () => {
    expect(read('writing-list.module.css')).toMatch(
      /\.row:hover \.arrow,\s*\.row:focus-visible \.arrow \{\s*transform: translateX/,
    );
  });
});
