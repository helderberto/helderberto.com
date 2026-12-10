import { siteConfig } from './site';
import type { Metadata } from 'next';

// Ref: https://nextjs.org/docs/app/api-reference/functions/generate-metadata#merging
export const sharedOpenGraph = {
  locale: 'en_US',
  siteName: siteConfig.name,
} satisfies Metadata['openGraph'];

export const sharedTwitter = {
  card: 'summary_large_image',
  creator: '@helderburato',
} satisfies Metadata['twitter'];
