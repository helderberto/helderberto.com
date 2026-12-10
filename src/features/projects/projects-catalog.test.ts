import { describe, expect, it } from 'vitest';
import fallback from './github-fallback.json';
import { FEATURED_NAMES, PROJECT_CATALOG, PROJECT_FILTERS } from './projects-catalog';

describe('projects catalog', () => {
  it('has a committed fallback for every project', () => {
    const names = fallback.map(({ name }) => name);

    expect(PROJECT_CATALOG.map(({ name }) => name).filter((name) => !names.includes(name))).toEqual(
      [],
    );
  });

  it('features projects that exist in the catalog', () => {
    const names = PROJECT_CATALOG.map(({ name }) => name);

    expect(FEATURED_NAMES.every((name) => names.includes(name))).toBe(true);
  });

  it('filters every topic in use', () => {
    const ids = PROJECT_FILTERS.map(({ id }) => id);

    expect(PROJECT_CATALOG.every(({ topic }) => ids.includes(topic))).toBe(true);
  });
});
