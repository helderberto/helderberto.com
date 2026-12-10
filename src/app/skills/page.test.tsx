import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import SkillsPage, { metadata } from './page';

describe('SkillsPage', () => {
  it('renders the skills page from the catalog', () => {
    render(<SkillsPage />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'From a fuzzy idea to a merged PR',
    );
    expect(screen.getByText('agent-skills · 43 skills · 4 agents')).toBeInTheDocument();
  });

  it('sets the title and canonical url', () => {
    expect(metadata.title).toBe('Agent Skills');
    expect(metadata.alternates?.canonical).toBe('/skills');
  });
});
