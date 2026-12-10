import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const MIN_CONTRAST = 4.5;

type Rgb = [number, number, number];

const globals = readFileSync(join(process.cwd(), 'src/app/globals.css'), 'utf8');
const panel = readFileSync(join(__dirname, 'panel.module.css'), 'utf8');

const block = (css: string, selector: string) => {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) {
    return '';
  }
  return css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
};

const declarations = (body: string) =>
  Object.fromEntries(
    [...body.matchAll(/^\s*(--?[\w-]+|color|background):\s*(.+?);$/gm)].map((match) => [
      match[1],
      match[2],
    ]),
  );

const themeTokens = (selector: string) => declarations(block(globals, selector));

const channels = (hex: string): Rgb =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;

const resolve = (value: string, tokens: Record<string, string>): Rgb => {
  const variable = value.match(/^var\((--[\w-]+)\)$/);
  if (variable) {
    return resolve(tokens[variable[1] ?? ''] ?? '', tokens);
  }
  const mix = value.match(/^color-mix\(in srgb, (.+?) (\d+)%, (.+)\)$/);
  if (mix) {
    const share = Number(mix[2]) / 100;
    const first = resolve(mix[1] ?? '', tokens);
    const second = resolve(mix[3] ?? '', tokens);
    return first.map((c, i) => c * share + (second[i] ?? 0) * (1 - share)) as Rgb;
  }
  return channels(value);
};

const luminance = (rgb: Rgb) => {
  const [r = 0, g = 0, b = 0] = rgb.map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: Rgb, b: Rgb) => {
  const [hi = 0, lo = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const selectedRow = declarations(block(panel, '.selected'));
const selectedAge = declarations(block(panel, '.selected .age'));

describe('grove panel session age', () => {
  it.each([
    ['light', ':root'],
    ['dark', '.dark'],
  ])('is readable on the selected row in %s', (_, selector) => {
    const tokens = { ...themeTokens(':root'), ...themeTokens(selector) };

    const ratio = contrast(
      resolve(selectedAge.color ?? '', tokens),
      resolve(selectedRow.background ?? '', tokens),
    );

    expect(ratio).toBeGreaterThanOrEqual(MIN_CONTRAST);
  });
});
