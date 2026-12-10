import { describe, expect, it } from 'vitest';
import { LANGUAGE_COLORS, languageColor } from './language-color';

describe('languageColor', () => {
  it.each(Object.entries(LANGUAGE_COLORS))('colours %s with %s', (language, color) => {
    expect(languageColor(language)).toBe(color);
  });

  it('falls back to the subtle token for other languages', () => {
    expect(languageColor('Brainfuck')).toBe('var(--subtle)');
  });
});
