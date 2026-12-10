import { PageHero } from '@/components';
import { siteConfig } from '@/config/site';

export function ProjectsHero() {
  return (
    <PageHero
      eyebrow={`Open source · ${siteConfig.social.github.replace('https://', '')}`}
      title="Built in the open."
      lede="Tools for coding agents, React hooks, and the configs every project of mine runs on. Stars and dates come from GitHub at build time."
    />
  );
}
