// Synced from agent-skills v4.19.3.
export interface OnRamp {
  command: string;
  when: string;
  mergesAt: string;
  how: string;
}

// From skills/guide/SKILL.md and each skill's `Next:` line.
export const onRamps: OnRamp[] = [
  {
    command: '/hb:debug',
    when: "Something's broken, flaky, or slow",
    mergesAt: 'retro',
    how: 'A feedback loop goes red on this bug first, then the fix lands with a regression test.',
  },
  {
    command: '/hb:feedback',
    when: 'Review comments piling up on your PR',
    mergesAt: 'to-pr',
    how: 'Sorts them into Address, Skip, Optional, and Discuss, then fixes the Address items test-first.',
  },
  {
    command: '/hb:to-stack',
    when: 'A PR too big to review',
    mergesAt: 'to-pr',
    how: 'Rebuilds it as a stack of small PRs, each on the one below, verified layer by layer, and opens them with linked bodies.',
  },
  {
    command: '/hb:code-review',
    when: "Someone else's PR",
    mergesAt: 'review',
    how: 'Quality and spec, side by side. Run `/hb:review` on the PR for the full panel.',
  },
  {
    command: '/hb:debate',
    when: 'Unsure a risky change is worth it',
    mergesAt: 'triage',
    how: 'An advocate, a skeptic, and a neutral investigator argue it over two rounds, then give one recommendation.',
  },
  {
    command: '/hb:refactor',
    when: 'Code that needs tests, splitting, or simplifying',
    mergesAt: 'review',
    how: 'Behavior stays frozen: untested code gets tests first, then one item at a time.',
  },
];
