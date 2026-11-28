import { render, screen, within } from '@/lib/testing-library';
import type { Skill } from '@/types/skills';
import { describe, expect, it } from 'vitest';
import { SkillCatalog } from './skill-catalog';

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
    />,
  );
}

describe('SkillCatalog', () => {
  it('groups skills under a heading each, then the subagents', () => {
    renderCatalog();

    expect(
      screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent),
    ).toEqual(['Build & test', 'Git & release', 'Subagents, Claude Code only']);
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
      within(screen.getByRole('region', { name: 'Git & release' })).getByText(
        'Auto',
      ),
    ).toBeInTheDocument();
  });

  it('explains the three tiers', () => {
    renderCatalog();

    expect(screen.getByText('you type it')).toBeInTheDocument();
    expect(
      screen.getByText('only the agent pulls it in, no command'),
    ).toBeInTheDocument();
  });
});
