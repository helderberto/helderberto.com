'use client';

import type { ComponentProps } from 'react';
import { useSiteHref } from '@/hooks/use-site-href';
import Link from 'next/link';

type SiteLinkProps = ComponentProps<typeof Link> & { href: string };

export function SiteLink({ href, ...props }: SiteLinkProps) {
  const siteHref = useSiteHref();

  return <Link href={siteHref(href)} {...props} />;
}
