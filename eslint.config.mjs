import { reactApp } from '@helderberto/eslint-config/react-app';
import nextPlugin from '@next/eslint-plugin-next';

// Next.js reads the default export of its app-router files.
const NEXT_ROUTE_FILES = [
  'src/app/**/{page,layout,not-found,route,opengraph-image,sitemap,robots}.{ts,tsx}',
];

export default [
  { ignores: ['.next/', 'out/', 'build/', 'coverage/', 'next-env.d.ts'] },
  ...reactApp,
  nextPlugin.configs['core-web-vitals'],
  { files: NEXT_ROUTE_FILES, rules: { 'import-x/no-default-export': 'off' } },
];
