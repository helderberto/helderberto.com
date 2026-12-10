import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync(join(process.cwd(), 'src/features/about/changelog.module.css'), 'utf8');
const SUPPORTS = '@supports (animation-timeline: view())';
const motion = css.slice(css.indexOf(SUPPORTS) + SUPPORTS.length);

describe('changelog timeline motion', () => {
  it('draws the timeline only where scroll-driven animation is supported', () => {
    expect(css).toContain(SUPPORTS);
    expect(css.slice(0, css.indexOf(SUPPORTS))).not.toContain('animation-timeline');
  });

  it('drives the line and each version dot from the scroll position', () => {
    expect(motion.match(/animation-timeline: view\(\)/g)).toHaveLength(2);
  });

  it('skips the animation under reduced motion', () => {
    expect(motion).toContain('@media (prefers-reduced-motion: no-preference)');
  });

  it('animates only transforms', () => {
    const keyframes = [...motion.matchAll(/@keyframes [\w-]+ \{([\s\S]*?\n {4}\})/g)];

    expect(keyframes.length).toBeGreaterThan(0);
    for (const [, body] of keyframes) {
      expect(body).toMatch(/transform:/);
      expect(body).not.toMatch(/(width|height|top|left|margin)\s*:/);
    }
  });
});
