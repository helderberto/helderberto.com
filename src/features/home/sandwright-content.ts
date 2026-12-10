export type TerminalTone = 'muted' | 'info' | 'peach' | 'success' | 'warning' | 'brand2';

interface Segment {
  text: string;
  tone?: TerminalTone;
}

interface TerminalLine {
  segments: Segment[];
  running?: boolean;
}

export const SANDWRIGHT = {
  label: 'Featured / Sandwright',
  title: 'Run coding agents in parallel. Land only what passes.',
  text: 'Each task gets its own sandbox, worktree and branch. No permission prompts, a time budget, and draft PRs from your issues.',
  cta: 'View on GitHub',
  href: 'https://github.com/helderberto/sandwright',
};

export const TERMINAL_LABEL = 'sandwright terminal session';

export const TERMINAL_LINES: TerminalLine[] = [
  {
    segments: [
      { text: '$', tone: 'muted' },
      { text: ' ' },
      { text: 'sandwright', tone: 'info' },
      { text: ' run ' },
      { text: '--issues --parallel', tone: 'peach' },
      { text: ' 3 ' },
      { text: '--budget', tone: 'peach' },
      { text: ' 2h' },
    ],
  },
  { segments: [{ text: '  3 sandboxes · 3 worktrees', tone: 'muted' }] },
  { segments: [{ text: '  ✓ #41 resume headline      merged', tone: 'success' }] },
  {
    segments: [{ text: '  ◐ #42 home tagline         running tests', tone: 'warning' }],
    running: true,
  },
  {
    segments: [{ text: '  ◐ #43 about page           agent working', tone: 'brand2' }],
    running: true,
  },
];
