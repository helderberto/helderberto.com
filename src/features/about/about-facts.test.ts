import { describe, expect, it } from 'vitest';
import { getAboutFacts } from './about-facts';

const posts = [{ date: '2026-03-24' }, { date: '2019-06-16' }, { date: '2021-01-02' }];

describe('getAboutFacts', () => {
  it('computes the post count and first year from the posts', () => {
    const facts = getAboutFacts(posts);

    expect(facts[1]).toEqual({ value: '3', label: 'posts since 2019' });
  });

  it('reads the first year in UTC', () => {
    const facts = getAboutFacts([{ date: '2020-01-01' }]);

    expect(facts[1]?.label).toBe('posts since 2020');
  });

  it('keeps the four facts in order', () => {
    expect(getAboutFacts(posts).map((fact) => fact.value)).toEqual(['15+', '3', '~20', '3']);
  });

  it('drops the year when there are no posts', () => {
    expect(getAboutFacts([])[1]).toEqual({ value: '0', label: 'posts' });
  });
});
