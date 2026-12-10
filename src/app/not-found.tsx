import { PageFrame, PageHero } from '@/components';
import type { Metadata } from 'next';
import Link from 'next/link';

export const NOT_FOUND_HEADING = 'This page could not be found.';

export const metadata: Metadata = {
  title: 'Page Not Found',
};

export default function NotFound() {
  return (
    <PageFrame>
      <PageHero eyebrow="404" title={NOT_FOUND_HEADING} lede={<Link href="/">Back to home</Link>} />
    </PageFrame>
  );
}
