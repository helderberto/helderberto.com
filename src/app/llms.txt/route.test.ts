import { siteConfig } from '@/config/site';
import { aboutLede } from '@/features/about/about-copy';
import * as posts from '@/features/posts';
import { PROJECTS_LEDE } from '@/features/projects/projects-content';
import { SKILLS_LEDE } from '@/features/skills/skills-content';
import { describe, expect, it, vi } from 'vitest';
import { GET } from './route';

describe('GET /llms.txt', () => {
  it('serves markdown titled with the site name and its summary', async () => {
    const response = await GET();
    const text = await response.text();

    expect(response.headers.get('Content-Type')).toBe('text/markdown; charset=utf-8');
    expect(text.startsWith(`# ${siteConfig.name}\n\n> ${siteConfig.author.tagline}`)).toBe(true);
  });

  it('links the main pages with their ledes', async () => {
    const text = await (await GET()).text();

    expect(text).toContain(`- [About](${siteConfig.url}/about): ${aboutLede}`);
    expect(text).toContain(`- [Projects](${siteConfig.url}/projects): ${PROJECTS_LEDE}`);
    expect(text).toContain(`- [Skills](${siteConfig.url}/skills): ${SKILLS_LEDE}`);
  });

  it('lists every post with an absolute link and its excerpt', async () => {
    vi.spyOn(posts, 'getAllPosts').mockResolvedValue([
      { slug: 'newest', title: 'Newest', date: '2024-05-02', excerpt: 'Fresh.' },
      { slug: 'older', title: 'Older', date: '2023-01-01', excerpt: 'Old.' },
    ]);

    const text = await (await GET()).text();

    expect(text).toContain(`- [Newest](${siteConfig.url}/posts/newest): Fresh.`);
    expect(text).toContain(`- [Older](${siteConfig.url}/posts/older): Old.`);
  });

  it('points to the feed and profiles under Optional', async () => {
    const text = await (await GET()).text();
    const optional = text.slice(text.indexOf('## Optional'));

    expect(optional).toContain(`${siteConfig.url}/feed.xml`);
    expect(optional).toContain(siteConfig.social.github);
    expect(optional).toContain(siteConfig.social.linkedin);
  });
});
