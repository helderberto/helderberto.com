'use client';

import type { ComponentProps } from 'react';
import { siteConfig } from '@/config/site';
import Link from 'next/link';
import { useSyncExternalStore } from 'react';

const RESUME_HOST = 'resume.helderberto.com';

const subscribe = () => () => {};
const onResumeHost = () => location.host === RESUME_HOST;
const onServer = () => false;

type SiteLinkProps = ComponentProps<typeof Link> & { href: string };

// The resume subdomain serves the same pages, so relative links would keep readers on it.
export function SiteLink({ href, ...props }: SiteLinkProps) {
  const offSite = useSyncExternalStore(subscribe, onResumeHost, onServer);

  return <Link href={offSite ? `${siteConfig.url}${href}` : href} {...props} />;
}
