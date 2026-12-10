import { describe, expect, it } from 'vitest';
import { CAREER_DOTS, CAREER_LINES, CAREER_YEARS } from './career-data';
import { VERTICAL_GRAPH, verticalLines, verticalRows } from './career-vertical';

describe('verticalRows', () => {
  const rows = verticalRows();

  it('has one row per commit, oldest first', () => {
    expect(rows).toHaveLength(CAREER_DOTS.length);
    expect(rows.map(({ x }) => x)).toEqual(
      [...CAREER_DOTS.map(({ x }) => x)].sort((a, b) => a - b),
    );
  });

  it('keeps every labelled commit', () => {
    expect(rows.filter(({ label }) => label)).toHaveLength(
      CAREER_DOTS.filter(({ label }) => label).length,
    );
  });

  it('puts each year on the commit at the same position', () => {
    for (const { name, x } of CAREER_YEARS) {
      expect(rows.find((row) => row.x === x)?.year).toBe(name);
    }
  });

  it('keeps the two main-line colours in one lane and gives each branch its own', () => {
    const lane = (label: string) => rows.find((row) => row.label === label)?.lane;

    expect(lane('Burn')).toBe(lane('Homeyou'));
    expect(lane('monorepo + CI')).not.toBe(lane('Homeyou'));
    expect(lane('Claude Code · agent-skills · sandwright')).not.toBe(lane('monorepo + CI'));
  });

  it('names a branch on its first commit only', () => {
    expect(rows.filter(({ branch }) => branch).map(({ branch }) => branch)).toEqual([
      'frontend',
      'platform',
      'agents',
    ]);
  });

  it('spaces rows evenly down the graph', () => {
    rows.forEach(({ y }, index) => {
      expect(y).toBe(index * VERTICAL_GRAPH.pitch + VERTICAL_GRAPH.pitch / 2);
    });
  });
});

describe('verticalLines', () => {
  it('draws one line per career line, in the same colours', () => {
    expect(verticalLines().map(({ tone }) => tone)).toEqual(CAREER_LINES.map(({ tone }) => tone));
  });

  it('runs the main line from the first to the last row', () => {
    const rows = verticalRows();
    const [peach, brand] = verticalLines();

    expect(peach?.d).toMatch(new RegExp(`^M${VERTICAL_GRAPH.lanes[0]} ${rows[0]?.y} `));
    expect(brand?.d).toContain(`V${rows[rows.length - 1]?.y}`);
  });

  it('forks each branch sideways from its parent', () => {
    const [, , platform, agents] = verticalLines();

    expect(platform?.d).toContain('C');
    expect(platform?.d).toContain(`${VERTICAL_GRAPH.lanes[1]}`);
    expect(agents?.d).toContain(`${VERTICAL_GRAPH.lanes[2]}`);
  });

  it('keeps the draw-in timing of the horizontal graph', () => {
    expect(verticalLines().map(({ from, to }) => [from, to])).toEqual(
      CAREER_LINES.map(({ from, to }) => [from, to]),
    );
  });
});
