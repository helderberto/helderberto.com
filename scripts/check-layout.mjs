// Acceptance check for the layout spec. Serves out/ and checks every route at five widths.
// Usage: npm run build && npm run check:layout
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import process from 'node:process';
import { extname, join } from 'node:path';
import { chromium } from 'playwright';

const root = join(import.meta.dirname, '..');
const out = join(root, 'out');
const WIDTHS = [320, 390, 768, 1024, 1440];
const TOLERANCE = 1;
const TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.xml': 'application/xml',
};

if (!existsSync(out)) {
  console.error('out/ not found. Run npm run build first.');
  process.exit(1);
}

const posts = readdirSync(join(root, 'posts'))
  .filter((file) => file.endsWith('.md'))
  .slice(0, 2)
  .map((file) => `/posts/${file.replace(/\.md$/, '')}`);
const ROUTES = ['/', '/posts', ...posts, '/projects', '/skills', '/about', '/resume', '/404'];

const resolveFile = (url) => {
  const path = decodeURIComponent(url.split('?')[0]).replace(/\/$/, '');
  const candidates = [join(out, path), join(out, `${path}.html`), join(out, path, 'index.html')];
  return candidates.find((file) => existsSync(file) && extname(file)) ?? join(out, '404.html');
};

const server = createServer((request, response) => {
  const file = resolveFile(request.url ?? '/');
  response.writeHead(file.endsWith('404.html') && request.url !== '/404' ? 404 : 200, {
    'content-type': TYPES[extname(file)] ?? 'application/octet-stream',
  });
  response.end(readFileSync(file));
});
await new Promise((resolve) => server.listen(0, resolve));
const base = `http://localhost:${server.address().port}`;

const measure = () => {
  const px = (value) => parseFloat(value);
  const rect = (el) => el.getBoundingClientRect();
  const root = document.documentElement;
  const probe = document.createElement('div');
  probe.style.width = getComputedStyle(root).getPropertyValue('--measure').trim();
  document.body.append(probe);
  const measurePx = probe.getBoundingClientRect().width;
  probe.remove();

  const main = document.querySelector('main');
  const frame = [...main.querySelectorAll('div')].find(
    (el) => px(getComputedStyle(el).borderLeftWidth) > 0,
  );
  const headerInner = document.querySelector('header > div');
  const footerInner = document.querySelector('footer > div');
  const h1 = main.querySelector('h1');
  const edges = {
    headerLogo: rect(document.querySelector('header a')).left,
    h1: h1 ? rect(h1).left : null,
    footerLogo: rect(document.querySelector('footer a')).left,
  };
  const trigger = document.querySelector('header button[aria-label="Open command palette"]');
  const hint = trigger?.querySelector('kbd');
  const hintVisible = hint && getComputedStyle(hint).display !== 'none';
  const triggerWrapped = Boolean(
    trigger &&
    (rect(trigger).height > 44 ||
      (hintVisible && rect(hint).height > px(getComputedStyle(hint).fontSize) * 1.9)),
  );
  const lines = [headerInner, frame, footerInner].map((el) =>
    el ? [rect(el).left, rect(el).right] : null,
  );
  const inCard = (el) =>
    [...main.querySelectorAll('*')].some(
      (node) =>
        node !== el && node.contains(el) && px(getComputedStyle(node).borderTopLeftRadius) > 0,
    );
  const headings = [...main.querySelectorAll('section > h2, section > h1, section > div > h1')]
    .filter((el) => !inCard(el) && !el.closest('.rs-root'))
    .map((el) => ({ text: el.textContent.slice(0, 30), left: rect(el).left }));
  const wide = [
    ...document.querySelectorAll(
      'article[aria-labelledby="post-title"] p, article[aria-labelledby="post-title"] li, [aria-labelledby="detail-title"] p, h1 + p',
    ),
  ]
    .map((el) => ({ text: el.textContent.slice(0, 30), width: rect(el).width }))
    .filter(({ width }) => width > measurePx + 0.5);
  return {
    overflow: root.scrollWidth - root.clientWidth,
    edges,
    lines,
    triggerWrapped,
    headings,
    wide,
    measurePx,
  };
};

const near = (a, b) => Math.abs(a - b) <= TOLERANCE;

const problemsOf = (result) => {
  const { headerLogo, h1, footerLogo } = result.edges;
  const [header, frame, footer] = result.lines;
  const framed = Boolean(header && frame && footer);
  const lineMismatch =
    !framed ||
    [frame, footer].some((line) => !near(line[0], header[0]) || !near(line[1], header[1]));
  return [
    result.overflow > 0 && `horizontal scroll by ${result.overflow}px`,
    (!near(headerLogo, footerLogo) || (h1 !== null && !near(headerLogo, h1))) &&
      `left edges differ: logo ${headerLogo}, h1 ${h1}, footer ${footerLogo}`,
    result.triggerWrapped && 'search trigger wraps onto two lines',
    lineMismatch && `frame lines differ: ${JSON.stringify(result.lines)}`,
    ...result.headings
      .filter((heading) => !near(heading.left, headerLogo))
      .map(
        (heading) => `section "${heading.text}" starts at ${heading.left}, expected ${headerLogo}`,
      ),
    ...result.wide.map(
      ({ text, width }) => `"${text}" is ${width}px wide, measure is ${result.measurePx}px`,
    ),
  ].filter(Boolean);
};

const browser = await chromium.launch();
const failures = (
  await Array.fromAsync(WIDTHS, async (width) => {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    const found = await Array.fromAsync(ROUTES, async (route) => {
      await page.goto(`${base}${route}`, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const result = await page.evaluate(measure);
      return problemsOf(result).map((problem) => `${route} @${width}: ${problem}`);
    });
    await context.close();
    return found.flat();
  })
).flat();
await browser.close();
server.close();

const total = ROUTES.length * WIDTHS.length;
if (failures.length > 0) {
  console.error(failures.join('\n'));
  console.error(`check:layout FAILED: ${failures.length} problems in ${total} page checks`);
  process.exit(1);
}
console.log(
  `check:layout OK: ${ROUTES.length} routes x ${WIDTHS.length} widths (${WIDTHS.join(', ')}px), ${total} page checks`,
);
