export const SANDWRIGHT_COMMAND = 'sandwright run --issues --parallel 3 --budget 2h';

export const SANDWRIGHT_LANES = [
  { label: '#41 resume headline', status: 'merged', width: '100%', color: 'var(--success)' },
  { label: '#42 home tagline', status: 'tests', width: '100%', color: 'var(--warning)', run: true },
  { label: '#43 about page', status: 'agent', width: '38%', color: 'var(--brand-2)' },
];

export const GROVE_QUERY = 'redesign';

export const GROVE_SESSIONS = [
  { label: 'helderberto.com · redesign', agent: 'claude', age: '2m', color: 'var(--peach)' },
  { label: 'sandwright · budget flag', agent: 'codex', age: '1h', color: 'var(--info)' },
  { label: 'grove · search ranking', agent: 'claude', age: '3h', color: 'var(--peach)' },
  { label: 'agent-skills · retro', agent: 'claude', age: '1d', color: 'var(--peach)' },
];
