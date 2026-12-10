import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { LAYOUT } from '@/config/layout';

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

describe('layout tokens', () => {
  it.each([
    ['--page-max', LAYOUT.pageMax],
    ['--measure', LAYOUT.measure],
    ['--gutter', LAYOUT.gutter],
    ['--space-section', LAYOUT.spaceSection],
    ['--hero-padding-block', LAYOUT.heroPaddingBlock],
    ['--header-h', LAYOUT.headerHeight],
    ['--tap', LAYOUT.tap],
  ])('%s matches the layout config', (name, value) => {
    expect(globals.light[name]).toBe(value);
  });

  it('keeps the legacy gutter name on the new token', () => {
    expect(globals.light['--space-gutter']).toBe('var(--gutter)');
  });
});

describe.each(THEMES)('%s menu tokens', (theme) => {
  it.each(['--sheen', '--shade', '--scrim'])('defines %s', (name) => {
    expect(globals[theme][name]).toMatch(/^rgb\(/);
  });
});

describe('menu token values', () => {
  it('uses the approved mobile board values', () => {
    expect(globals.dark['--scrim']).toBe('rgb(17 17 27 / 0.72)');
    expect(globals.light['--scrim']).toBe('rgb(239 241 245 / 0.72)');
    expect(globals.dark['--sheen']).toBe('rgb(255 255 255 / 0.55)');
    expect(globals.light['--shade']).toBe('rgb(76 79 105 / 0.25)');
  });
});

describe('menu scroll lock', () => {
  it('locks the body scroll while the mobile menu is open', () => {
    expect(read('src/app/globals.css')).toMatch(/body:has\(#menu\)\s*{\s*overflow:\s*hidden/);
  });
});

describe('motion tokens', () => {
  it.each([
    ['--duration-draw', '1600ms'],
    ['--duration-pop', '450ms'],
    ['--duration-slide', '400ms'],
  ])('%s is %s', (name, value) => {
    expect(globals.light[name]).toBe(value);
  });
});
