import type { ShareCardProps } from './share-card';
import { toLede } from './to-lede';

interface PageCardInput {
  eyebrow: string;
  title: string;
  lede: string;
}

export function pageCard({ eyebrow, title, lede }: PageCardInput): ShareCardProps {
  return { eyebrow, title, lede: toLede(lede) };
}
