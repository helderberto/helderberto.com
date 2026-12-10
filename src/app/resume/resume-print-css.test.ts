import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync(join(__dirname, 'resume.css'), 'utf8');

const extractPrintBlock = (source: string) => {
  const start = source.indexOf('@media print');
  if (start === -1) {
    return { print: '', screen: source };
  }
  const open = source.indexOf('{', start);
  let depth = 0;
  let end = open;
  for (; end < source.length; end += 1) {
    if (source[end] === '{') {
      depth += 1;
    } else if (source[end] === '}') {
      depth -= 1;
      if (depth === 0) {
        break;
      }
    }
  }
  return { print: source.slice(open, end), screen: source.slice(0, start) + source.slice(end + 1) };
};

const { print, screen } = extractPrintBlock(css);

describe('resume print stylesheet', () => {
  it('sets an A4 page', () => {
    expect(css).toMatch(/@page\s*{[^}]*size:\s*A4/);
  });

  it('hides the site chrome and screen-only controls', () => {
    expect(print).not.toBe('');
    expect(print).toMatch(/body:has\(\.rs-root\) > header/);
    expect(print).toMatch(/body:has\(\.rs-root\) > footer/);
    expect(print).toMatch(/\.rs-no-print/);
  });

  it('keeps every job whole across page breaks', () => {
    expect(css).toMatch(/\.rs-avoid-break\s*{[^}]*break-inside:\s*avoid/);
  });

  it('prints black on white without backgrounds', () => {
    expect(print).toMatch(/background:\s*#fff/);
    expect(print).not.toMatch(/var\(--(brand|surface|bg)\b/);
  });

  it('keeps the site chrome on screen', () => {
    expect(screen).not.toMatch(/body:has\(\.rs-root\) > (header|footer)/);
  });
});
