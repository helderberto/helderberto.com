import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { DEFER_DELAY_MS, deferScripts } from './defer-scripts.mjs';

const html = [
  '<html><head>',
  '<link rel="preload" as="script" fetchPriority="low" href="/_next/static/chunks/c.js"/>',
  '<link rel="preload" href="/f.woff2" as="font" crossorigin="" type="font/woff2"/>',
  '<script src="/_next/static/chunks/a.js" async=""></script>',
  '<script src="/_next/static/chunks/b.js" async=""></script>',
  '<script src="/_next/static/chunks/legacy.js" noModule=""></script>',
  '</head><body><main>hi</main>',
  '<script>self.__next_f.push([1,"x"])</script>',
  '<script src="/_next/static/chunks/c.js" async=""></script>',
  '</body></html>',
].join('');

const loaderOf = (output) => output.match(/<script data-deferred>([^<]*)<\/script>/)?.[1];

describe('deferScripts', () => {
  it('removes async chunk scripts from the document', () => {
    const output = deferScripts(html);

    expect(output).not.toContain('<script src="/_next/static/chunks/a.js"');
    expect(output).not.toContain('<script src="/_next/static/chunks/c.js"');
  });

  it('removes script preload links and keeps font preloads', () => {
    const output = deferScripts(html);

    expect(output).not.toContain('as="script"');
    expect(output).toContain('as="font"');
  });

  it('leaves nomodule and inline scripts alone', () => {
    const output = deferScripts(html);

    expect(output).toContain('<script src="/_next/static/chunks/legacy.js" noModule=""></script>');
    expect(output).toContain('<script>self.__next_f.push([1,"x"])</script>');
  });

  it('loads the removed chunks in order after the delay', () => {
    const loader = loaderOf(deferScripts(html));

    expect(loader).toContain(
      '["/_next/static/chunks/a.js","/_next/static/chunks/b.js","/_next/static/chunks/c.js"]',
    );
    expect(loader).toContain(`${DEFER_DELAY_MS}`);
    expect(loader).toContain("addEventListener('load'");
  });

  it('places the loader at the end of the body', () => {
    expect(deferScripts(html)).toMatch(/<script data-deferred>[^<]*<\/script><\/body>/);
  });

  it('returns pages without async chunk scripts unchanged', () => {
    const page = '<html><body><p>plain</p></body></html>';

    expect(deferScripts(page)).toBe(page);
  });

  it('is idempotent', () => {
    const once = deferScripts(html);

    expect(deferScripts(once)).toBe(once);
  });
});

describe('build script', () => {
  it('runs the deferral after next build', () => {
    const { scripts } = JSON.parse(readFileSync('package.json', 'utf8'));

    expect(scripts.build).toBe('next build && node scripts/defer-scripts.mjs');
  });
});
