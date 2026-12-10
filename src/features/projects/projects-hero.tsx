import { PageHero } from '@/components';
import { siteConfig } from '@/config/site';
import { PROJECTS_HEADING, PROJECTS_LEDE } from './projects-content';

export function ProjectsHero() {
  return (
    <PageHero
      eyebrow={`Open source · ${siteConfig.social.github.replace('https://', '')}`}
      title={PROJECTS_HEADING}
      lede={PROJECTS_LEDE}
    />
  );
}
