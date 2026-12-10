export type ReleaseTone = 'success' | 'brand-2' | 'brand' | 'peach';

export interface Release {
  version: string;
  name: string;
  range: string;
  companies: string[];
  tone: ReleaseTone;
  changes: string[];
}

/** The career changelog, newest first. */
export const releases: Release[] = [
  {
    version: 'v4.0.0',
    name: 'Agents',
    range: '2025 → now',
    companies: ['Claude Code', 'agent-skills', 'sandwright', 'grove'],
    tone: 'success',
    changes: [
      'Added: Claude Code in the daily loop, from spec to review',
      'Added: agent-skills, my engineering workflow written as skills',
      'Added: sandwright and grove, to steer agents at scale',
    ],
  },
  {
    version: 'v3.0.0',
    name: 'Platform',
    range: '2021 → now',
    companies: ['FARFETCH', 'PagerDuty'],
    tone: 'brand-2',
    changes: [
      'Added: micro-frontends and a NestJS backend-for-frontend over GraphQL',
      'Added: the npm workspaces monorepo and CI in Buildkite and GitHub Actions',
      'Changed: frontend standards adopted by product teams across the org',
    ],
  },
  {
    version: 'v2.0.0',
    name: 'Frontend',
    range: '2015 → now',
    companies: ['Homeyou', 'D3', 'Cheesecake Labs', 'PagerDuty'],
    tone: 'brand',
    changes: [
      'Added: React for brands in the US and Brazil',
      'Added: led a chapter of about 20 frontend engineers',
      'Changed: Ember and Backbone surfaces migrated to React',
    ],
  },
  {
    version: 'v1.0.0',
    name: 'Full-stack',
    range: '2011 → 2018',
    companies: ['Burn web.studio', 'Virtualiza', 'Applann Digital'],
    tone: 'peach',
    changes: [
      'Initial release: websites and web apps, from idea to deploy',
      'Added: founded and ran a software company as CTO',
    ],
  },
];
