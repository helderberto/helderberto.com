import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { SHARE_FONTS } from './share-tokens';

const FONT_DIRECTORY = join(process.cwd(), 'assets/fonts/share');

export const SHARE_FONT_FILES = [
  { name: SHARE_FONTS.brand, file: 'sora-latin-600-normal.woff', weight: 600 },
  { name: SHARE_FONTS.sans, file: 'geist-latin-400-normal.woff', weight: 400 },
  { name: SHARE_FONTS.mono, file: 'geist-mono-latin-400-normal.woff', weight: 400 },
] as const;

export async function loadShareFonts() {
  return Promise.all(
    SHARE_FONT_FILES.map(async ({ name, file, weight }) => ({
      name,
      weight,
      style: 'normal' as const,
      data: await readFile(join(FONT_DIRECTORY, file)),
    })),
  );
}
