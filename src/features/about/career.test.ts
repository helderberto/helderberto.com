import { describe, expect, it } from 'vitest';
import { releases } from './career';

describe('releases', () => {
  it('lists the changelog newest first, v4.0.0 down to v1.0.0', () => {
    expect(releases.map((release) => release.version)).toEqual([
      'v4.0.0',
      'v3.0.0',
      'v2.0.0',
      'v1.0.0',
    ]);
  });

  it('names each era', () => {
    expect(releases.map((release) => release.name)).toEqual([
      'Agents',
      'Platform',
      'Frontend',
      'Full-stack',
    ]);
  });

  it('lists the companies under each version', () => {
    const byVersion = Object.fromEntries(releases.map((r) => [r.version, r.companies]));

    expect(byVersion['v1.0.0']).toEqual(['Burn web.studio', 'Virtualiza', 'Applann Digital']);
    expect(byVersion['v2.0.0']).toEqual(['Homeyou', 'D3', 'Cheesecake Labs', 'PagerDuty']);
    expect(byVersion['v3.0.0']).toEqual(['FARFETCH', 'PagerDuty']);
    expect(byVersion['v4.0.0']).toEqual(['Claude Code', 'agent-skills', 'sandwright', 'grove']);
  });

  it('gives every release a range and at least one change', () => {
    for (const release of releases) {
      expect(release.range).toMatch(/^\d{4} → (\d{4}|now)$/);
      expect(release.changes.length).toBeGreaterThan(0);
    }
  });
});
