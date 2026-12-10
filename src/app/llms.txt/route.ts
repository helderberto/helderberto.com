import { siteConfig } from '@/config/site';
import { aboutLede } from '@/features/about/about-copy';
import { getAllPosts } from '@/features/posts';
import { PROJECTS_LEDE } from '@/features/projects/projects-content';
import { SKILLS_LEDE } from '@/features/skills/skills-content';

export const dynamic = 'force-static';

const link = ({ title, url, note }: { title: string; url: string; note?: string }) =>
  `- [${title}](${url})${note ? `: ${note}` : ''}`;

// Follows llmstxt.org: an H1, a summary quote, then link lists by section.
export async function GET() {
  const posts = await getAllPosts();
  const { url } = siteConfig;

  const text = [
    `# ${siteConfig.name}`,
    `> ${siteConfig.author.tagline}`,
    '## Pages',
    [
      link({ title: 'About', url: `${url}/about`, note: aboutLede }),
      link({ title: 'Projects', url: `${url}/projects`, note: PROJECTS_LEDE }),
      link({ title: 'Skills', url: `${url}/skills`, note: SKILLS_LEDE }),
      link({ title: 'Resume', url: siteConfig.resumeUrl }),
    ].join('\n'),
    '## Posts',
    posts
      .map((post) =>
        link({ title: post.title, url: `${url}/posts/${post.slug}`, note: post.excerpt }),
      )
      .join('\n'),
    '## Optional',
    [
      link({ title: 'RSS feed', url: `${url}/feed.xml` }),
      link({ title: 'GitHub', url: siteConfig.social.github }),
      link({ title: 'LinkedIn', url: siteConfig.social.linkedin }),
    ].join('\n'),
  ].join('\n\n');

  return new Response(`${text}\n`, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
