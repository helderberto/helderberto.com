import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { SkillsClose } from './skills-close';

describe('SkillsClose', () => {
  it('repeats the install command and links the changelog and repo', () => {
    render(
      <SkillsClose
        version="4.19.2"
        changelogUrl="https://example.com/CHANGELOG.md"
        repoUrl="https://example.com/repo"
        installCommand="npx skills add helderberto/agent-skills"
      />,
    );

    expect(
      screen.getByRole('heading', { level: 2, name: 'Start with one command' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Copy install command' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Read the v4.19.2 changelog' }),
    ).toHaveAttribute('href', 'https://example.com/CHANGELOG.md');
    expect(
      screen.getByRole('link', { name: 'Browse the source on GitHub' }),
    ).toHaveAttribute('href', 'https://example.com/repo');
  });
});
