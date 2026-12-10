import type { IconName } from '@/components';

export const HERO_HEADLINE =
  'Frontend platforms, the tooling around them, and the agents that ship on them.';

export const HERO_LEDE =
  'Senior Software Engineer at PagerDuty. I build with React, TypeScript, Node.js and coding agents, and write about the workflow and the tools I build.';

interface Feature {
  icon: IconName;
  label: string;
  title: string;
  text: string;
}

export const FEATURES: Feature[] = [
  {
    icon: 'monorepo',
    label: 'Platform',
    title: 'Monorepo and CI',
    text: 'I created and maintain the frontend monorepo at PagerDuty: npm workspaces, Buildkite and GitHub Actions, and the developer experience on top.',
  },
  {
    icon: 'projects',
    label: 'Architecture',
    title: 'Standards teams build on',
    text: 'TypeScript and Vite guidelines, and the incident list moved from Ember and Backbone to React.',
  },
  {
    icon: 'agents',
    label: 'Agents',
    title: 'Agents, from spec to review',
    text: 'Coding agents in the loop, with sandboxes, skills and checks that decide what lands.',
  },
];
