import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import SkillsPage, { metadata } from './page';

describe('SkillsPage', () => {
  it('renders the skills page from the catalog', () => {
    render(<SkillsPage />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Agent skills: my SDLC toolbelt for AI coding agents',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('43 skills, 4 subagents')).toBeInTheDocument();
  });

  it('sets the title and canonical url', () => {
    expect(metadata.title).toBe('Agent Skills');
    expect(metadata.alternates?.canonical).toBe('/skills');
  });
});
