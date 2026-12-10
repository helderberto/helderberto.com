import { describe, expect, it } from 'vitest';
import { TITLE_MIN_SIZE, TITLE_STEPS } from './share-tokens';
import { titleSize } from './title-size';

const [short, medium] = TITLE_STEPS;

describe('titleSize', () => {
  it('uses the largest step up to the first limit', () => {
    expect(titleSize('a'.repeat(short.maxLength))).toBe(short.size);
  });

  it('steps down just past the first limit', () => {
    expect(titleSize('a'.repeat(short.maxLength + 1))).toBe(medium.size);
  });

  it('keeps the medium step up to the second limit', () => {
    expect(titleSize('a'.repeat(medium.maxLength))).toBe(medium.size);
  });

  it('uses the smallest size past the second limit', () => {
    expect(titleSize('a'.repeat(medium.maxLength + 1))).toBe(TITLE_MIN_SIZE);
  });
});
