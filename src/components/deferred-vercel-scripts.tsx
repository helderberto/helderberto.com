'use client';

import { usePageLoaded } from '@/hooks/use-page-loaded';
import { lazy, Suspense } from 'react';

const VercelScripts = lazy(() =>
  import('@/lib/vercel').then(({ Analytics, SpeedInsights }) => ({
    default: () => (
      <>
        <Analytics />
        <SpeedInsights />
      </>
    ),
  })),
);

export function DeferredVercelScripts() {
  const pageLoaded = usePageLoaded();

  return pageLoaded ? (
    <Suspense>
      <VercelScripts />
    </Suspense>
  ) : null;
}
