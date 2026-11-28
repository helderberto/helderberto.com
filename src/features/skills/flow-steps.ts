// Synced from agent-skills v4.19.3.
export interface FlowStep {
  name: string;
  phase: string;
  usage: string;
  summary: string;
  pulls: string[];
  next: string;
  transcript: string[];
}

// Copy from each step's SKILL.md and the walkthrough in docs/workflow.md
// of helderberto/agent-skills. Backticks mark inline code.
export const flowSteps: FlowStep[] = [
  {
    name: 'triage',
    phase: 'Triage',
    usage: '/hb:triage [idea | ticket | #42 | PR URL | stack trace]',
    summary:
      'Classifies any input (an idea, a bug, a ticket, a PR, a stack trace), sizes it S, M, or L, and names the command to type. With no arguments it reads git, the tracker, and the PR, then tells you where you are.',
    pulls: [],
    next: 'Next: `/hb:<cmd> <args>`',
    transcript: [
      'You: /hb:triage add dark mode support',
      'AI:  L, fuzzy feature → /hb:grill dark mode',
    ],
  },
  {
    name: 'grill',
    phase: 'Grill',
    usage: '/hb:grill [idea | slug]',
    summary:
      'Interviews you in rounds until the plan has no open decisions. Each round asks the whole frontier: every decision whose prerequisites are already settled. Every question comes with a recommended answer, so a bare "yes" accepts it.',
    pulls: ['domain-modeling', 'to-adr'],
    next: 'Next: `/hb:to-spec <slug>`, with `<slug>` derived from the idea.',
    transcript: [
      'You: /hb:grill dark mode',
      'AI:  Interviews you in rounds; writes settled terms to the glossary and ADRs inline.',
      '     Next: /hb:to-spec dark-mode',
    ],
  },
  {
    name: 'to-spec',
    phase: 'Spec',
    usage: '/hb:to-spec [idea | spec slug]',
    summary:
      'Turns the settled conversation into a spec, in `.specs/specs/` by default or your GitHub or Jira tracker. It never interviews: an open branch sends you back to the grill.',
    pulls: ['domain-modeling'],
    next: 'Next: `/hb:to-tickets <spec ref>`',
    transcript: [
      'You: /hb:to-spec dark-mode',
      'AI:  Writes .specs/specs/dark-mode.md from the conversation, no re-interview.',
      '     Next: /hb:to-tickets dark-mode',
    ],
  },
  {
    name: 'to-tickets',
    phase: 'Tickets',
    usage: '/hb:to-tickets <ticket | spec>',
    summary:
      'Slices the spec into tracer-bullet tickets: thin vertical slices through every layer, each demoable on its own. Each ticket declares blocking edges, the tickets that must land before it starts.',
    pulls: [],
    next: 'Next: `/hb:build <spec ref>` (Recommended — one ticket per invocation) or done for now.',
    transcript: [
      'You: /hb:to-tickets dark-mode',
      'AI:  Slices the spec into tracer-bullet tickets with blocking edges.',
    ],
  },
  {
    name: 'build',
    phase: 'Build',
    usage: '/hb:build [spec-ref | @tickets-file] [--all]',
    summary:
      'Implements the next unblocked ticket test-first, at the seams its acceptance criteria name. A seam is where you can change behavior without editing in that place. Then it runs the checks and offers a commit. `--all` fans every ticket out to parallel subagents after one approval.',
    pulls: ['tdd', 'check', 'commit'],
    next: 'Next: `/hb:build <slug>` for Ticket N+1, or `/hb:review` once every ticket is done.',
    transcript: [
      'You: /hb:build dark-mode',
      'AI:  Implements the next unblocked ticket test-first via tdd, then lint and',
      '     type-check. Marks checkboxes, commits.',
      '     /hb:build dark-mode --all fans the tickets out to parallel subagents,',
      '     frontier by frontier, after one approval.',
    ],
  },
  {
    name: 'review',
    phase: 'Review',
    usage: '/hb:review [PR-number-or-branch] [agent-count]',
    summary:
      'Fans the diff out to parallel read-only reviewers, each in its own subagent, and merges their findings into one severity-ranked verdict. Two reviewers landing on the same line is the strongest signal, so it surfaces that.',
    pulls: [
      'safe-repo',
      'a11y-audit',
      'i18n',
      'perf-audit',
      'deps-audit',
      'harden',
      'test-auditor',
      'perf-auditor',
      'security-auditor',
    ],
    next: 'Next: REQUEST CHANGES → fix, re-run `/hb:review`. NEEDS DISCUSSION → settle it with the user, or `/hb:debate <finding>` for a go/no-go, then re-run. APPROVE → `/hb:to-pr`.',
    transcript: [
      'You: /hb:review',
      'AI:  Fans out reviewers in parallel (correctness, standards, spec + checkboxes,',
      '     tests + coverage, quality bar, a11y-audit, safe-repo, ...).',
      '     Consolidates findings into Critical / Important / Suggestion.',
    ],
  },
  {
    name: 'to-pr',
    phase: 'Ship',
    usage:
      '/hb:to-pr [--safe] [--skip-ci] [--diagram[=flow|sequence|class|state]]',
    summary:
      'Gates the branch, pushes it, and opens a PR on your template, writing every field itself: a summary visual, before and after evidence, merge danger. Then it watches CI and debugs a red run, two rounds at most. It never force-pushes.',
    pulls: ['check', 'to-adr', 'commit', 'safe-repo', 'debug'],
    next: 'Next: `/hb:to-release <PR>` for a library, else `/hb:retro` in this session, before `/clear`.',
    transcript: [
      'You: /hb:to-pr',
      'AI:  Gate (check, ADR check), push, writes the PR body itself (Summary visual,',
      '     Before/After evidence, merge danger), gh pr create, then watches CI.',
    ],
  },
  {
    name: 'retro',
    phase: 'Retro',
    usage: '/hb:retro [transcript path]',
    summary:
      "Looks back over the session and suggests changes to the agent's environment, not the code: navigation pointers, checks, coding standards, steering files. Mechanical mistakes become checks; judgment calls become standards. It applies only what you pick.",
    pulls: ['create-skill'],
    next: 'Next: a Bug prevention candidate → `/hb:architecture-audit <specifics>`.',
    transcript: [
      'You: /hb:retro',
      'AI:  Suggests environment fixes from this session: pointers, checks, standards.',
    ],
  },
];
