import { readFileSync } from 'node:fs';
import { join } from 'node:path';

interface Route {
  src: string;
  status?: number;
  has?: { type: string; value: string }[];
  headers?: Record<string, string>;
}

const { routes } = JSON.parse(readFileSync(join(process.cwd(), 'vercel.json'), 'utf8')) as {
  routes: Route[];
};

const onResumeHost = (route: Route) =>
  route.has?.some(({ type, value }) => type === 'host' && value === 'resume.helderberto.com');

const leaveIndex = routes.findIndex((route) => onResumeHost(route) && route.status === 308);
const leaveResume = routes[leaveIndex];

const redirectOf = (path: string) => {
  const match = new RegExp(leaveResume?.src ?? '$^').exec(path);
  return match ? (leaveResume?.headers?.Location ?? '').replace('$1', match[1] ?? '') : null;
};

describe('resume subdomain routes', () => {
  it.each(['/posts', '/posts/some-post', '/about', '/skills', '/projects'])(
    'sends %s to the main site',
    (path) => {
      expect(redirectOf(path)).toBe(`https://helderberto.com${path}`);
    },
  );

  it.each([
    '/',
    '/resume',
    '/resume/opengraph-image',
    '/resume.txt',
    '/_next/static/chunks/app.js',
    '/icon.svg',
    '/feed.xml',
  ])('keeps %s on the resume subdomain', (path) => {
    expect(redirectOf(path)).toBeNull();
  });

  it('redirects before the root rewrite runs', () => {
    const rewriteIndex = routes.findIndex((route) => onResumeHost(route) && route.src === '^/$');

    expect(leaveIndex).toBeGreaterThanOrEqual(0);
    expect(leaveIndex).toBeLessThan(rewriteIndex);
  });
});
