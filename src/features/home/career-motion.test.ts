import { describe, expect, it } from 'vitest';
import { CAREER_DOTS, CAREER_LINES } from './career-data';
import { careerProgress } from './career-motion';

describe('careerProgress', () => {
  it('is 0 at the first commit and 1 at the head', () => {
    const xs = CAREER_DOTS.map(({ x }) => x);

    expect(careerProgress(Math.min(...xs))).toBe(0);
    expect(careerProgress(Math.max(...xs))).toBe(1);
  });

  it('grows with x', () => {
    expect(careerProgress(600)).toBeGreaterThan(careerProgress(300));
  });

  it('starts every line inside the graph', () => {
    for (const { from } of CAREER_LINES) {
      expect(careerProgress(from)).toBeGreaterThanOrEqual(0);
      expect(careerProgress(from)).toBeLessThan(1);
    }
  });
});
