export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: 'var(--info)',
  JavaScript: 'var(--warning)',
  Shell: 'var(--success)',
  Astro: 'var(--peach)',
  Go: 'var(--brand-2)',
};

export function languageColor(language: string) {
  return LANGUAGE_COLORS[language] ?? 'var(--subtle)';
}
