import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const ENTER_KEYFRAMES = [
  { file: 'src/components/page-transition.module.css', name: 'page-enter' },
  { file: 'src/features/home/hero.module.css', name: 'hero-enter' },
  { file: 'src/features/projects/projects-hero.module.css', name: 'enter' },
];

const keyframesBody = (css: string, name: string) => {
  const start = css.indexOf(`@keyframes ${name} `);
  const open = css.indexOf('{', start);
  let depth = 0;
  for (let end = open; end < css.length; end += 1) {
    if (css[end] === '{') {
      depth += 1;
    } else if (css[end] === '}') {
      depth -= 1;
      if (depth === 0) {
        return css.slice(open, end + 1);
      }
    }
  }
  return '';
};

describe('enter animations', () => {
  it.each(ENTER_KEYFRAMES)('$name moves without fading', ({ file, name }) => {
    const css = readFileSync(join(process.cwd(), file), 'utf8');
    const body = keyframesBody(css, name);

    expect(body).toContain('transform');
    expect(body).not.toMatch(/opacity/);
  });
});
