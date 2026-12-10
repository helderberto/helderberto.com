import { describe, expect, it } from 'vitest';
import { demoteHeadings } from './demote-headings';

describe('demoteHeadings', () => {
  it('turns each h2 into an h3', () => {
    expect(demoteHeadings('Intro\n\n## One\n\ntext\n\n## Two')).toBe(
      'Intro\n\n### One\n\ntext\n\n### Two',
    );
  });

  it('leaves h3 and deeper alone', () => {
    expect(demoteHeadings('### Deep\n#### Deeper')).toBe('### Deep\n#### Deeper');
  });

  it('leaves ## inside a line alone', () => {
    expect(demoteHeadings('use ## in text')).toBe('use ## in text');
  });
});
