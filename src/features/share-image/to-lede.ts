import { LEDE_MAX_LENGTH } from './share-tokens';

/** Keeps whole sentences or clauses that fit the limit, ending on a period. */
export function toLede(text: string) {
  const normalized = text.replace(/\s+/g, ' ').trim();

  if (normalized.length <= LEDE_MAX_LENGTH) {
    return normalized;
  }

  const head = normalized.slice(0, LEDE_MAX_LENGTH + 1);
  const cut = Math.max(head.lastIndexOf('.'), head.lastIndexOf(','));

  if (cut > 0) {
    return `${normalized.slice(0, cut)}.`;
  }

  return `${head.slice(0, head.lastIndexOf(' '))}…`;
}
