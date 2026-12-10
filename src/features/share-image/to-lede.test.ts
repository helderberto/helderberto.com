import { describe, expect, it } from 'vitest';
import { LEDE_MAX_LENGTH } from './share-tokens';
import { toLede } from './to-lede';

describe('toLede', () => {
  it('keeps a short text as it is', () => {
    expect(toLede('One short line.')).toBe('One short line.');
  });

  it('collapses whitespace', () => {
    expect(toLede('One   short\nline.')).toBe('One short line.');
  });

  it('keeps text that is exactly at the limit', () => {
    const text = 'a'.repeat(LEDE_MAX_LENGTH);

    expect(toLede(text)).toBe(text);
  });

  it('drops the sentence that does not fit', () => {
    const first = 'First sentence is here.';
    const text = `${first} ${'word '.repeat(30)}`;

    expect(toLede(text)).toBe(first);
  });

  it('ends on a period at the last clause that fits', () => {
    const clause = 'Senior Software Engineer at PagerDuty. I build with React, TypeScript';
    const text = `${clause}, ${'and more '.repeat(20)}`;

    expect(toLede(text)).toBe(`${clause}.`);
  });

  it('cuts at a word with an ellipsis when there is no punctuation', () => {
    const lede = toLede('word '.repeat(60));

    expect(lede.endsWith('word…')).toBe(true);
    expect(lede.length).toBeLessThanOrEqual(LEDE_MAX_LENGTH);
  });
});
