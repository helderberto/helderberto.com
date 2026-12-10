import { CAREER_BRANCHES, CAREER_DOTS, CAREER_LINES, CAREER_YEARS, type Tone } from './career-data';

export const VERTICAL_GRAPH = { width: 80, pitch: 56, fork: 28, lanes: [12, 40, 68] };

const LANE: Record<Tone, number> = { peach: 0, brand: 0, brand2: 1, success: 2 };
const PARENT_LANE: Partial<Record<Tone, number>> = { brand2: 0, success: 1 };
const BRANCH_TONE: Record<string, Tone> = {
  frontend: 'brand',
  platform: 'brand2',
  agents: 'success',
};

interface Row {
  x: number;
  y: number;
  lane: number;
  tone: Tone;
  label?: string;
  year?: string;
  branch?: string;
  solid?: boolean;
  head?: boolean;
}

const sortedDots = () => [...CAREER_DOTS].sort((a, b) => a.x - b.x);

export function verticalRows(): Row[] {
  const seen = new Set<Tone>();
  return sortedDots().map(({ x, tone, label, solid, head }, index) => {
    const branch = CAREER_BRANCHES.find(
      ({ name }) => BRANCH_TONE[name] === tone && !seen.has(tone),
    );
    seen.add(tone);
    return {
      x,
      y: index * VERTICAL_GRAPH.pitch + VERTICAL_GRAPH.pitch / 2,
      lane: LANE[tone],
      tone,
      label,
      solid,
      head,
      year: CAREER_YEARS.find((year) => year.x === x)?.name,
      branch: branch?.name,
    };
  });
}

const yAt = (rows: Row[], x: number) => {
  const after = Math.max(
    rows.findIndex((row) => row.x >= x),
    1,
  );
  const [from, to] = [rows[after - 1], rows[after]];
  if (!from || !to) {
    return 0;
  }
  const ratio = (x - from.x) / (to.x - from.x);
  return Math.round(from.y + ratio * (to.y - from.y));
};

export function verticalLines() {
  const rows = verticalRows();
  const { lanes, fork } = VERTICAL_GRAPH;
  return CAREER_LINES.map(({ tone, from, to }) => {
    const [start, end] = [yAt(rows, from), yAt(rows, to)];
    const lane = lanes[LANE[tone]];
    const parent = PARENT_LANE[tone];
    const d =
      parent === undefined
        ? `M${lane} ${start} V${end}`
        : `M${lanes[parent]} ${start} C${lanes[parent]} ${start + fork} ${lane} ${start} ${lane} ${start + fork} V${end}`;
    return { d, tone, from, to };
  });
}
