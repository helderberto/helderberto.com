import { render, screen } from '@/lib/testing-library';
import { describe, expect, it } from 'vitest';
import { FlowDiagrams } from './flow-diagrams';
import { getSkillsDiagrams } from './skills-diagrams';

describe('FlowDiagrams', () => {
  it('captions the review and build diagrams under their own headings', () => {
    const [review, build] = getSkillsDiagrams();
    render(<FlowDiagrams review={review} build={build} />);

    expect(
      screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent),
    ).toEqual([
      '/hb:review is a panel, not a prompt',
      '/hb:build --all works a task graph',
    ]);
    expect(
      screen.getByRole('figure', {
        name: '/hb:review fans out, then converges',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('figure', {
        name: '/hb:build --all works the task graph',
      }),
    ).toBeInTheDocument();
  });
});
