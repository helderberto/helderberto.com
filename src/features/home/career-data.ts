export type Tone = 'peach' | 'brand' | 'brand2' | 'success';
type Anchor = 'start' | 'middle' | 'end';

interface Placed {
  x: number;
  y: number;
  anchor?: Anchor;
}

interface Labelled extends Placed {
  name: string;
}

interface Dot {
  x: number;
  y: number;
  tone: Tone;
  solid?: boolean;
  head?: boolean;
}

export const CAREER_TITLE = 'Fifteen years: full-stack, frontend, platform, agents.';
export const CAREER_COMMAND = 'git log --graph --since=2011';
export const CAREER_AGENTS_LABEL = 'Claude Code · agent-skills · sandwright';
export const CAREER_DESCRIPTION =
  'Career as a git graph from 2011 to 2026: full-stack until 2015, then frontend as the main line, a platform branch from 2021 and an agents branch from 2025';
export const CAREER_VIEWBOX = { width: 1200, height: 290 };

export const CAREER_LINES: { d: string; tone: Tone }[] = [
  { d: 'M40 80 H339', tone: 'peach' },
  { d: 'M339 80 H1160', tone: 'brand' },
  { d: 'M787 80 C820 80 820 160 860 160 H1160', tone: 'brand2' },
  { d: 'M1050 160 C1075 160 1075 230 1105 230 H1160', tone: 'success' },
];

export const CAREER_DOTS: Dot[] = [
  { x: 40, y: 80, tone: 'peach' },
  { x: 189, y: 80, tone: 'peach' },
  { x: 339, y: 80, tone: 'brand' },
  { x: 413, y: 80, tone: 'brand' },
  { x: 563, y: 80, tone: 'brand' },
  { x: 637, y: 80, tone: 'brand' },
  { x: 787, y: 80, tone: 'brand' },
  { x: 861, y: 80, tone: 'brand' },
  { x: 1010, y: 160, tone: 'brand2' },
  { x: 1128, y: 230, tone: 'success', solid: true },
  { x: 1160, y: 80, tone: 'brand', solid: true, head: true },
];

export const CAREER_COMPANIES: Labelled[] = [
  { name: 'Burn', x: 40, y: 52 },
  { name: 'Virtualiza', x: 189, y: 52, anchor: 'middle' },
  { name: 'Homeyou', x: 339, y: 52, anchor: 'middle' },
  { name: 'Applann', x: 413, y: 116, anchor: 'middle' },
  { name: 'D3', x: 563, y: 52, anchor: 'middle' },
  { name: 'Cheesecake', x: 637, y: 116, anchor: 'middle' },
  { name: 'FARFETCH', x: 787, y: 52, anchor: 'middle' },
  { name: 'PagerDuty', x: 861, y: 116, anchor: 'middle' },
];

export const CAREER_NOTES: Labelled[] = [
  { name: 'monorepo + CI', x: 1010, y: 196, anchor: 'middle' },
  { name: 'BFF · GraphQL', x: 860, y: 196, anchor: 'middle' },
  { name: CAREER_AGENTS_LABEL, x: 1118, y: 266, anchor: 'end' },
];

export const CAREER_BRANCHES: Labelled[] = [
  { name: 'frontend', x: 1160, y: 52, anchor: 'end' },
  { name: 'platform', x: 1160, y: 146, anchor: 'end' },
  { name: 'agents', x: 1160, y: 216, anchor: 'end' },
];

export const CAREER_YEARS: Labelled[] = [
  { name: '2011', x: 40, y: 286 },
  { name: '2016', x: 413, y: 286, anchor: 'middle' },
  { name: '2021', x: 787, y: 286, anchor: 'middle' },
  { name: '2026', x: 1160, y: 286, anchor: 'end' },
];
