import { siteConfig } from '@/config/site';
import { THEME_LABELS, THEME_OPTIONS, type ThemeOption } from '@/features/theme';
import type { IconName } from '@/components/icon-shapes';
import type { Post } from '@/types/post';
import type { SkillLink } from '@/types/skills';

export const PALETTE_GROUPS = {
  recentPosts: 'Recent posts',
  posts: 'Posts',
  pages: 'Pages',
  skills: 'Skills',
  actions: 'Actions',
} as const;

export const RECENT_POSTS_COUNT = 3;

export interface PaletteItem {
  id: string;
  group: string;
  label: string;
  icon: IconName;
  meta?: string;
  run: () => void;
}

interface PaletteItemsOptions {
  posts: Post[];
  skills: SkillLink[];
  query: string;
  theme: ThemeOption;
  navigate: (href: string) => void;
  setTheme: (theme: ThemeOption) => void;
}

interface PageLink {
  label: string;
  icon: IconName;
  href: string;
}

const formatMeta = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { day: '2-digit', month: 'short', timeZone: 'UTC' });

const nextTheme = (theme: ThemeOption) =>
  THEME_OPTIONS[(THEME_OPTIONS.indexOf(theme) + 1) % THEME_OPTIONS.length] ?? THEME_OPTIONS[0];

/** Recent posts and every command, or only those whose label contains the query. */
export function getPaletteItems({
  posts,
  skills,
  query,
  theme,
  navigate,
  setTheme,
}: PaletteItemsOptions): PaletteItem[] {
  const normalized = query.trim().toLowerCase();
  const toPostItem =
    (group: string) =>
    (post: Post): PaletteItem => ({
      id: `post-${post.slug}`,
      group,
      label: post.title,
      icon: 'posts',
      meta: formatMeta(post.date),
      run: () => navigate(`/posts/${post.slug}`),
    });
  const page = ({ label, icon, href }: PageLink): PaletteItem => ({
    id: `page-${label.toLowerCase()}`,
    group: PALETTE_GROUPS.pages,
    label,
    icon,
    run: () => navigate(href),
  });
  const pages: PaletteItem[] = [
    page({ label: 'Home', icon: 'home', href: '/' }),
    page({ label: 'Projects', icon: 'projects', href: '/projects' }),
    page({ label: 'Skills', icon: 'skills', href: '/skills' }),
    page({ label: 'About', icon: 'about', href: '/about' }),
    {
      id: 'page-resume',
      group: PALETTE_GROUPS.pages,
      label: 'Resume',
      icon: 'resume',
      run: () => window.location.assign(siteConfig.resumeUrl),
    },
  ];
  const skillItems: PaletteItem[] = skills.map((skill) => ({
    id: `skill-${skill.name}`,
    group: PALETTE_GROUPS.skills,
    label: skill.command ?? skill.name,
    icon: 'terminal',
    run: () => navigate(skill.href),
  }));
  const next = nextTheme(theme);
  const actions: PaletteItem[] = [
    {
      id: 'action-theme',
      group: PALETTE_GROUPS.actions,
      label: `Switch theme to ${THEME_LABELS[next]}`,
      icon: 'theme',
      run: () => setTheme(next),
    },
    {
      id: 'action-copy-email',
      group: PALETTE_GROUPS.actions,
      label: 'Copy email address',
      icon: 'copy',
      run: () => {
        navigator.clipboard.writeText(siteConfig.author.email).catch(() => {});
      },
    },
    {
      id: 'action-github',
      group: PALETTE_GROUPS.actions,
      label: 'Open GitHub',
      icon: 'external',
      run: () => window.open(siteConfig.social.github, '_blank', 'noopener'),
    },
  ];

  if (!normalized) {
    return [
      ...posts.slice(0, RECENT_POSTS_COUNT).map(toPostItem(PALETTE_GROUPS.recentPosts)),
      ...pages,
      ...actions,
    ];
  }
  return [
    ...posts.map(toPostItem(PALETTE_GROUPS.posts)),
    ...pages,
    ...skillItems,
    ...actions,
  ].filter((item) => item.label.toLowerCase().includes(normalized));
}
