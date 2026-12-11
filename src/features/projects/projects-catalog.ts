import type { ProjectTopic } from '@/types/project';

export const GITHUB_OWNER = 'helderberto';

export interface ProjectMeta {
  name: string;
  description: string;
  topic: ProjectTopic;
  npm?: string;
}

export const FEATURED_NAMES = ['sandwright', 'grove'];

export const PROJECT_CATALOG: ProjectMeta[] = [
  {
    name: 'sandwright',
    description:
      'Runs coding agents on your tasks in parallel, each in its own sandbox, worktree and branch. Lands what passes your checks.',
    topic: 'agents',
  },
  {
    name: 'grove',
    description:
      'Pick up where your coding agents left off: a fast TUI to find and resume agent sessions across git worktrees.',
    topic: 'agents',
  },
  {
    name: 'blinkplate',
    description:
      'Visual regression checks for pull requests. Screenshots the baseline and the new version in your own CI, and blocks broken or unapproved changes.',
    topic: 'agents',
    npm: 'blinkplate',
  },
  {
    name: 'agent-skills',
    description: 'Battle-tested software engineering skills for AI coding agents.',
    topic: 'agents',
  },
  {
    name: 'use-is-mounted-ref',
    description: 'React hooks that abort async work on unmount or when a newer call starts.',
    topic: 'react',
    npm: 'use-is-mounted-ref',
  },
  {
    name: 'coding-standards',
    description:
      'My lint, format, test and build configs as npm packages and a Go module, plus a CLI that creates projects following them.',
    topic: 'tooling',
  },
  {
    name: 'maximus',
    description: 'The typed helpers every Node and React project rewrites. Zero dependencies.',
    topic: 'tooling',
  },
  {
    name: 'dotfiles',
    description: 'Set up a macOS environment quickly and easily.',
    topic: 'tooling',
  },
  {
    name: 'use-clipboard-api',
    description: 'A React hook that consumes the Web Clipboard API.',
    topic: 'react',
    npm: 'use-clipboard-api',
  },
  {
    name: 'react-effectless',
    description: 'ESLint plugin and hooks that detect and fix useEffect anti-patterns.',
    topic: 'react',
    npm: 'react-effectless',
  },
  {
    name: 'migflow',
    description: 'AI-powered playbooks for real-world code migrations.',
    topic: 'agents',
  },
  {
    name: 'use-tgl',
    description: 'A React hook to toggle component visibility.',
    topic: 'react',
    npm: 'use-tgl',
  },
  {
    name: 'nextjs-boilerplate',
    description: 'Boilerplate with TypeScript, React, Next.js and CSS modules.',
    topic: 'tooling',
  },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'agents', label: 'Agents' },
  { id: 'react', label: 'React' },
  { id: 'tooling', label: 'Tooling' },
] as const;

export type ProjectFilterId = (typeof PROJECT_FILTERS)[number]['id'];
