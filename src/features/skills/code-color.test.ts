import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const read = (file: string) => readFileSync(join(__dirname, file), 'utf8');

describe('skills code text', () => {
  it.each(['copy-command.module.css', 'install-list.module.css', 'flow-panel.module.css'])(
    'follows the theme in %s, since its background is a theme surface',
    (file) => {
      expect(read(file)).not.toMatch(/var\(--syntax-/);
    },
  );
});
