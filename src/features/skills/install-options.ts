export interface InstallOption {
  agent: string;
  commands: string[];
  note?: string;
  guide?: string;
}

export const ANY_AGENT = 'Any Agent';

export const HERO_AGENTS = [
  'Claude Code',
  'Codex',
  'Gemini CLI',
  'Grok',
  'VS Code',
  ANY_AGENT,
] as const;

const docs = 'https://github.com/helderberto/agent-skills/blob/main/docs';

// Copied as is from the agent-skills README, except Grok and VS Code: those come from the skills CLI docs.
export const installOptions: InstallOption[] = [
  {
    agent: ANY_AGENT,
    commands: ['npx skills add helderberto/agent-skills'],
    note: 'Uses the skills CLI. Installs into 70+ agents. Skills only, no subagents.',
  },
  {
    agent: 'Claude Code',
    commands: [
      '/plugin marketplace add helderberto/agent-skills',
      '/plugin install hb@helderberto-skills',
    ],
    note: 'Ships the subagents too.',
  },
  {
    agent: 'Codex',
    commands: [
      'codex plugin marketplace add helderberto/agent-skills',
      'codex plugin add hb@helderberto-skills',
    ],
    guide: `${docs}/codex-setup.md`,
  },
  {
    agent: 'Cursor',
    commands: ['rsync -a agent-skills/skills/ .cursor/skills/'],
    note: 'Clone the repo first.',
    guide: `${docs}/cursor-setup.md`,
  },
  {
    agent: 'Antigravity CLI',
    commands: ['agy plugin install https://github.com/helderberto/agent-skills'],
    guide: `${docs}/antigravity-setup.md`,
  },
  {
    agent: 'Gemini CLI',
    commands: [
      'gemini skills install https://github.com/helderberto/agent-skills.git --path skills',
    ],
    guide: `${docs}/gemini-cli-setup.md`,
  },
  {
    agent: 'GitHub Copilot',
    commands: [
      'copilot plugin marketplace add helderberto/agent-skills',
      'copilot plugin install hb@helderberto-skills',
    ],
    guide: `${docs}/copilot-setup.md`,
  },
  {
    agent: 'Grok',
    commands: ['npx skills add helderberto/agent-skills -a grok'],
    note: 'Uses the skills CLI and installs into `.grok/skills/`. Skills only, no subagents.',
  },
  {
    agent: 'VS Code',
    commands: ['npx skills add helderberto/agent-skills -a github-copilot'],
    note: 'Uses the skills CLI and installs into `.agents/skills/`, a project folder VS Code lists for skills.',
    guide: 'https://code.visualstudio.com/docs/agents/reference/agent-skills-reference',
  },
  {
    agent: 'OpenCode',
    commands: [],
    note: 'Clone, copy `skills/*` to `.opencode/skills/`, and paste the `AGENTS.md` section from the setup guide into yours.',
    guide: `${docs}/opencode-setup.md`,
  },
  {
    agent: 'Other agents',
    commands: ['npx skills@latest add helderberto/agent-skills -a <agent>'],
    note: 'devin, windsurf, amp, pi; omit `-a` to choose.',
  },
];
