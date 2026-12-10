import { siteConfig } from '@/config/site';
import { useCallback } from 'react';
import { useClientSnapshot } from './use-client-snapshot';

const RESUME_HOST = 'resume.helderberto.com';

const onResumeHost = () => location.host === RESUME_HOST;
const onServer = () => false;

/**
 * The resume subdomain serves the same pages, so relative links would keep readers on it.
 * There, paths point at the main site instead.
 */
export function useSiteHref() {
  const offSite = useClientSnapshot(onResumeHost, onServer);
  return useCallback((path: string) => (offSite ? `${siteConfig.url}${path}` : path), [offSite]);
}
