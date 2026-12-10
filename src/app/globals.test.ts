import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

type Theme = 'light' | 'dark';
type Tokens = Record<string, string>;

const THEMES: Theme[] = ['light', 'dark'];
const FONT_TOKENS = ['--font-sans', '--font-mono', '--font-brand'];

const read = (path: string) => readFileSync(join(process.cwd(), path), 'utf8');

function themeOf(selector: string): Theme | undefined {
  if (selector.includes('dark')) {
    return 'dark';
  }
  return selector.trim().startsWith(':root') ? 'light' : undefined;
}

function parse(css: string) {
  const tokens: Record<Theme, Tokens> = { light: {}, dark: {} };
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const rule of withoutComments.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const theme = themeOf(rule[1] ?? '');
    for (const declaration of (rule[2] ?? '').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
      if (theme && declaration[1] && declaration[2]) {
        tokens[theme][declaration[1]] = declaration[2].replace(/\s+/g, ' ').trim();
      }
    }
  }
  return tokens;
}

const brand = parse(read('assets/brand/colors/tokens.css'));
const globals = parse(read('src/app/globals.css'));

describe.each(THEMES)('%s tokens', (theme) => {
  const expected = Object.entries(brand[theme]).filter(([name]) => !FONT_TOKENS.includes(name));

  it.each(expected)('%s matches the brand tokens', (name, value) => {
    expect(globals[theme][name]).toBe(value);
  });
});

describe('fonts', () => {
  it.each(FONT_TOKENS)('%s falls back to a system stack', (name) => {
    expect(globals.light[name]).toMatch(/^var\(--font-[\w-]+\), /);
  });
});

describe('legacy tokens', () => {
  it.each([
    ['--background', 'var(--bg)'],
    ['--foreground', 'var(--text)'],
    ['--primary', 'var(--brand)'],
    ['--muted-foreground', 'var(--muted)'],
    ['--border', 'var(--line)'],
  ])('%s maps to %s', (name, value) => {
    expect(globals.light[name]).toBe(value);
  });
});
