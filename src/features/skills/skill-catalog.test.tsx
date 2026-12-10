import { render, screen, userEvent, within } from '@/lib/testing-library';
import type { Skill } from '@/types/skills';
import { describe, expect, it } from 'vitest';
import { FlowSelectionProvider, useFlowSelection } from './flow-selection';
import { flowSteps } from './flow-steps';
import { SkillCatalog } from './skill-catalog';

const build = flowSteps.find((step) => step.name === 'build');

function SelectBuild() {
  const { select } = useFlowSelection();
  return (
    <button type="button" onClick={() => select('build')}>
      Select build
    </button>
  );
}

const tdd: Skill = {
  name: 'tdd',
  command: null,
  tier: 'model',
  group: 'Build & test',
  blurb: 'Red → green → refactor, via `vitest`',
  url: 'https://example.com/skills/tdd/SKILL.md',
};
const commit: Skill = {
  ...tdd,
  name: 'commit',
  tier: 'both',
  group: 'Git & release',
  url: 'https://example.com/skills/commit/SKILL.md',
};

function renderCatalog() {
  render(
    <FlowSelectionProvider>
      <SelectBuild />
      <SkillCatalog
        groups={[
          { name: 'Build & test', skills: [tdd] },
          { name: 'Git & release', skills: [commit] },
        ]}
        agents={[
          {
            name: 'test-auditor',
            description: 'Audit test effectiveness.',
            url: 'https://example.com/agents/test-auditor.md',
          },
        ]}
      />
    </FlowSelectionProvider>,
  );
}

describe('SkillCatalog', () => {
  it('groups skills under a heading each, then the subagents', () => {
    renderCatalog();

    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Build & test',
      'Git & release',
      'Subagents, Claude Code only',
    ]);
  });

  it('links each skill to its SKILL.md and anchors it by name', () => {
    renderCatalog();

    const link = screen.getByRole('link', { name: 'tdd' });
    expect(link).toHaveAttribute('href', tdd.url);
    expect(link.closest('li')).toHaveAttribute('id', 'tdd');
    expect(screen.getByRole('link', { name: 'test-auditor' })).toHaveAttribute(
      'href',
      'https://example.com/agents/test-auditor.md',
    );
  });

  it('badges each skill with its tier', () => {
    renderCatalog();

    const group = screen.getByRole('region', { name: 'Build & test' });
    expect(within(group).getByText('Model')).toBeInTheDocument();
    expect(
      within(screen.getByRole('region', { name: 'Git & release' })).getByText('Auto'),
    ).toBeInTheDocument();
  });

  it('lights the skills the selected step pulls in', async () => {
    const user = userEvent.setup();
    renderCatalog();
    expect(build?.pulls).toContain('tdd');

    expect(screen.getByRole('link', { name: 'tdd' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Select build' }));

    expect(
      screen.getByRole('link', { name: 'tdd, used by the selected step' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'test-auditor' })).toBeInTheDocument();
  });

  it('explains the three tiers', () => {
    renderCatalog();

    expect(screen.getByText('you type it')).toBeInTheDocument();
    expect(screen.getByText('only the agent pulls it in, no command')).toBeInTheDocument();
  });
});
