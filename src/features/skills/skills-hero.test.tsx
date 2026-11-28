import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { SkillsHero } from './skills-hero';

function renderHero() {
  render(
    <SkillsHero
      skillCount={43}
      agentCount={4}
      installCommand="npx skills add helderberto/agent-skills"
    />,
  );
}

describe('SkillsHero', () => {
  it('says what it is and for whom', () => {
    renderHero();

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Agent skills: my SDLC toolbelt for AI coding agents',
      }),
    ).toBeInTheDocument();
  });

  it('states the counts from the catalog', () => {
    renderHero();

    expect(screen.getByText('43 skills, 4 subagents')).toBeInTheDocument();
  });

  it('offers the install command and a way into the flow', () => {
    renderHero();

    expect(
      screen.getByText('npx skills add helderberto/agent-skills'),
    ).toHaveRole('code');
    expect(
      screen.getByRole('button', { name: 'Copy install command' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Walk the flow' })).toHaveAttribute(
      'href',
      '#flow',
    );
  });

  it('shows a session from the walkthrough after the actions', () => {
    renderHero();

    const session = screen.getByRole('figure', {
      name: 'A session, from docs/workflow.md',
    });
    const cta = screen.getByRole('link', { name: 'Walk the flow' });
    expect(session).toHaveTextContent('Next: /hb:to-spec dark-mode');
    expect(
      cta.compareDocumentPosition(session) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });
});
