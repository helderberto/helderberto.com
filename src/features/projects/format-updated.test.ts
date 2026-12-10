import { describe, expect, it, vi } from 'vitest';
import { formatUpdated } from './format-updated';

describe('formatUpdated', () => {
  it('shows the short month and year', () => {
    expect(formatUpdated('2026-12-08T13:02:11Z')).toBe('Dec 2026');
  });

  it('reads the UTC month in a zone behind UTC', () => {
    vi.stubEnv('TZ', 'America/Los_Angeles');

    expect(formatUpdated('2026-12-01T00:30:00Z')).toBe('Dec 2026');
  });
});
