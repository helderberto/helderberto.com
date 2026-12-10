import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkShareImages } from './check-share-images.mjs';

const ROUTES = ['index', 'posts', 'projects', 'skills', 'about', 'resume', 'posts/hello'];

const page = ({ image = '/opengraph-image', omit = '', card = 'summary_large_image' } = {}) =>
  [
    ['property', 'og:image', `https://helderberto.com${image}`],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['property', 'og:image:alt', 'Alt'],
    ['name', 'twitter:image', `https://helderberto.com${image}`],
    ['name', 'twitter:card', card],
  ]
    .filter(([, name]) => name !== omit)
    .map(([attribute, name, value]) => `<meta ${attribute}="${name}" content="${value}"/>`)
    .join('');

function setup(overrides = {}) {
  const root = mkdtempSync(join(tmpdir(), 'share-'));
  const outDirectory = join(root, 'out');
  const postsDirectory = join(root, 'posts');
  mkdirSync(join(outDirectory, 'posts'), { recursive: true });
  mkdirSync(postsDirectory);
  writeFileSync(join(postsDirectory, 'hello.md'), '');
  writeFileSync(join(outDirectory, 'opengraph-image'), '');

  for (const route of ROUTES) {
    writeFileSync(join(outDirectory, `${route}.html`), overrides[route] ?? page());
  }

  return { outDirectory, postsDirectory };
}

describe('checkShareImages', () => {
  it('passes when every route has its tags and image', () => {
    expect(checkShareImages(setup())).toEqual([]);
  });

  it('reports a route with no HTML', () => {
    const options = setup();
    writeFileSync(join(options.postsDirectory, 'second.md'), '');

    expect(checkShareImages(options)).toEqual([expect.stringContaining('posts/second: no HTML')]);
  });

  it('reports a missing tag', () => {
    const options = setup({ about: page({ omit: 'og:image:alt' }) });

    expect(checkShareImages(options)).toEqual(['about: missing og:image:alt']);
  });

  it('reports a missing twitter image', () => {
    const options = setup({ skills: page({ omit: 'twitter:image' }) });

    expect(checkShareImages(options)).toEqual(['skills: missing twitter:image']);
  });

  it('reports an image file that is not in the export', () => {
    const options = setup({ resume: page({ image: '/resume/opengraph-image' }) });

    expect(checkShareImages(options)).toEqual([
      expect.stringContaining('resume: og:image points to'),
      expect.stringContaining('resume: twitter:image points to'),
    ]);
  });

  it('reports a twitter card that is not large', () => {
    const options = setup({ index: page({ card: 'summary' }) });

    expect(checkShareImages(options)).toEqual(['index: twitter:card is summary']);
  });
});
