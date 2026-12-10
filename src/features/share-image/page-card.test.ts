import { describe, expect, it } from 'vitest';
import { pageCard } from './page-card';
import { LEDE_MAX_LENGTH } from './share-tokens';

describe('pageCard', () => {
  it('passes the eyebrow and title through', () => {
    expect(pageCard({ eyebrow: 'about', title: 'Title', lede: 'Lede.' })).toEqual({
      eyebrow: 'about',
      title: 'Title',
      lede: 'Lede.',
    });
  });

  it('truncates a long lede', () => {
    const { lede } = pageCard({ eyebrow: 'about', title: 'Title', lede: 'word '.repeat(60) });

    expect(lede?.length).toBeLessThanOrEqual(LEDE_MAX_LENGTH);
  });
});
