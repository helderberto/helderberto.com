// Fails when a route of the static export lacks share image tags or the image file they point to.
// Usage: npm run check:share (after npm run build)
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import process from 'node:process';

const REQUIRED_ROUTES = ['index', 'posts', 'projects', 'skills', 'about', 'resume'];
const POSTS_DIRECTORY = 'posts';
const TAGS = [
  { attribute: 'property', name: 'og:image' },
  { attribute: 'property', name: 'og:image:width' },
  { attribute: 'property', name: 'og:image:height' },
  { attribute: 'property', name: 'og:image:alt' },
  { attribute: 'name', name: 'twitter:image' },
  { attribute: 'name', name: 'twitter:card' },
];
const IMAGE_TAGS = ['og:image', 'twitter:image'];

const htmlFiles = (directory) =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);

    if (entry.isDirectory()) {
      return htmlFiles(path);
    }

    return entry.name.endsWith('.html') ? [path] : [];
  });

const content = (html, { attribute, name }) =>
  html.match(new RegExp(`<meta ${attribute}="${name}" content="([^"]*)"`))?.[1];

const routeErrors = ({ route, html, outDirectory }) => {
  const values = Object.fromEntries(TAGS.map((tag) => [tag.name, content(html, tag)]));
  const missing = TAGS.filter(({ name }) => !values[name]).map(
    ({ name }) => `${route}: missing ${name}`,
  );
  const card = values['twitter:card'];
  const wrongCard =
    card && card !== 'summary_large_image' ? [`${route}: twitter:card is ${card}`] : [];
  const absent = IMAGE_TAGS.filter(
    (name) => values[name] && !existsSync(join(outDirectory, new URL(values[name]).pathname)),
  ).map((name) => `${route}: ${name} points to ${values[name]}, which is not in ${outDirectory}`);

  return [...missing, ...wrongCard, ...absent];
};

export function checkShareImages({ outDirectory, postsDirectory = POSTS_DIRECTORY }) {
  const pages = new Map(
    htmlFiles(outDirectory).map((file) => [
      relative(outDirectory, file).replace(/\.html$/, ''),
      readFileSync(file, 'utf8'),
    ]),
  );
  const slugs = readdirSync(postsDirectory).map((file) => `posts/${file.replace(/\.md$/, '')}`);

  return [...REQUIRED_ROUTES, ...slugs].flatMap((route) => {
    const html = pages.get(route);

    if (!html) {
      return [`${route}: no HTML in ${outDirectory}`];
    }

    return routeErrors({ route, html, outDirectory });
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const errors = checkShareImages({ outDirectory: join(import.meta.dirname, '..', 'out') });

  if (errors.length > 0) {
    console.error(errors.join('\n'));
    process.exit(1);
  }

  console.log('Share images: every route has og:image, size, alt and twitter:image.');
}
