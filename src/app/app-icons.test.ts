import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { metadata } from './layout';

vi.mock('next/font/google', () => {
  const font = vi.fn(({ variable }: { variable: string }) => ({ variable: `class${variable}` }));
  return { Geist: font, Geist_Mono: font, Sora: font };
});

const appDir = path.join(process.cwd(), 'src/app');
const publicDir = path.join(process.cwd(), 'public');

const readManifest = () =>
  JSON.parse(fs.readFileSync(path.join(publicDir, 'site.webmanifest'), 'utf8')) as {
    icons: { src: string; sizes: string }[];
    theme_color: string;
    background_color: string;
  };

describe('app icons', () => {
  it.each(['icon.svg', 'apple-icon.png', 'favicon.ico'])(
    'ships %s as a Next file convention',
    (file) => {
      expect(fs.existsSync(path.join(appDir, file))).toBe(true);
    },
  );

  it('switches the favicon mark with the colour scheme', () => {
    const svg = fs.readFileSync(path.join(appDir, 'icon.svg'), 'utf8');

    expect(svg).toContain('prefers-color-scheme: dark');
  });

  it('keeps the old favicons out of the metadata so the file convention wins', () => {
    expect(metadata.icons).toBeUndefined();
  });

  it('points the manifest at icons that exist', () => {
    const { icons } = readManifest();

    expect(icons.map(({ sizes }) => sizes)).toEqual(['192x192', '512x512']);
    icons.forEach(({ src }) => {
      expect(fs.existsSync(path.join(publicDir, src))).toBe(true);
    });
  });

  it('colours the manifest with the dark background token', () => {
    const { theme_color, background_color } = readManifest();

    expect(theme_color).toBe('#11111b');
    expect(background_color).toBe('#11111b');
  });
});
