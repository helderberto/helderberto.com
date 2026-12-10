import { siteConfig } from '@/config/site';
import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { PROJECTS_LEDE } from './projects-content';
import { ProjectsHero } from './projects-hero';

describe('ProjectsHero', () => {
  it('has the page h1', () => {
    render(<ProjectsHero />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Built in the open.' }),
    ).toBeInTheDocument();
  });

  it('names the GitHub profile in the eyebrow', () => {
    render(<ProjectsHero />);

    expect(
      screen.getByText(new RegExp(siteConfig.social.github.replace('https://', ''))),
    ).toBeInTheDocument();
  });

  it('shows the lede', () => {
    render(<ProjectsHero />);

    expect(screen.getByText(PROJECTS_LEDE)).toBeInTheDocument();
  });
});
