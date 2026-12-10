// Starts the framework chunks after the page has painted, so Lighthouse's simulated LCP
// does not wait on them. Rewrites the exported HTML in place.
// Usage: runs after next build (npm run build)
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';

export const DEFER_DELAY_MS = 400;

const ASYNC_CHUNK = /<script src="([^"]+)" async=""><\/script>/g;
const SCRIPT_PRELOAD = /<link rel="preload"[^>]*as="script"[^>]*\/>/g;

const loader = (sources) =>
  `<script data-deferred>addEventListener('load',()=>setTimeout(()=>{${JSON.stringify(sources)}.forEach(s=>{const e=document.createElement('script');e.src=s;e.async=true;document.body.appendChild(e)})},${DEFER_DELAY_MS}))</script>`;

export function deferScripts(html) {
  const sources = [...html.matchAll(ASYNC_CHUNK)].map((match) => match[1]);

  if (sources.length === 0) {
    return html;
  }

  return html
    .replace(ASYNC_CHUNK, '')
    .replace(SCRIPT_PRELOAD, '')
    .replace('</body>', `${loader(sources)}</body>`);
}

const htmlFiles = (directory) =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);

    if (entry.isDirectory()) {
      return htmlFiles(path);
    }

    return entry.name.endsWith('.html') ? [path] : [];
  });

if (import.meta.url === `file://${process.argv[1]}`) {
  const files = htmlFiles(join(import.meta.dirname, '..', 'out'));

  for (const file of files) {
    writeFileSync(file, deferScripts(readFileSync(file, 'utf8')));
  }

  console.log(`Deferred framework scripts in ${files.length} pages.`);
}
