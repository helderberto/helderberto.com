import { describe, expect, it } from 'vitest';
import { GROVE_SESSIONS, SANDWRIGHT_LANES } from './illustrative-data';

describe('illustrative data', () => {
  it('animates only the running lane', () => {
    expect(SANDWRIGHT_LANES.filter(({ run }) => run)).toHaveLength(1);
  });

  it('lists sessions with an age', () => {
    expect(GROVE_SESSIONS.every(({ age }) => age.length > 0)).toBe(true);
  });
});
