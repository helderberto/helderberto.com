import { NAV_LINKS } from '@/components/nav-links';
import { siteConfig } from '@/config/site';
import { THEME_LABELS, THEME_OPTIONS, type ThemeOption } from '@/features/theme';
import { assert, describe, expect, it, vi } from 'vitest';
import { getPaletteItems, PALETTE_GROUPS, RECENT_POSTS_COUNT } from './palette-items';

const posts = Array.from({ length: 6 }, (_, index) => ({
  slug: `post-${index + 1}`,
  title: `Post ${index + 1}`,
  date: '2024-01-05',
  excerpt: '',
}));

const skills = [
  { name: 'grill', command: '/hb:grill', href: '/skills#flow-tab-grill' },
  {
    name: 'domain-modeling',
    command: null,
    href: '/skills#domain-modeling',
  },
];

const PAGE_LABELS = ['Home', ...NAV_LINKS.map(({ label }) => label), 'Resume'];
const switchLabel = (theme: ThemeOption) => `Switch theme to ${THEME_LABELS[theme]}`;

interface ItemsOptions {
  query?: string;
  theme?: ThemeOption;
  postList?: typeof posts;
}

function items({ query = '', theme = 'system', postList = posts }: ItemsOptions = {}) {
  const navigate = vi.fn();
  const setTheme = vi.fn();
  const list = getPaletteItems({ posts: postList, skills, query, navigate, theme, setTheme });
  const find = (label: string) => {
    const item = list.find((candidate) => candidate.label === label);
    assert(item);
    return item;
  };
  return {
    list,
    labels: list.map((item) => item.label),
    run: (label: string) => find(label).run(),
    find,
    navigate,
    setTheme,
  };
}

describe('getPaletteItems', () => {
  describe('listing', () => {
    it('lists recent posts, pages and actions', () => {
      expect(items().labels).toEqual([
        ...posts.slice(0, RECENT_POSTS_COUNT).map((post) => post.title),
        ...PAGE_LABELS,
        switchLabel('light'),
        'Copy email address',
        'Open GitHub',
      ]);
    });

    it('groups items in order', () => {
      const groups = [...new Set(items().list.map((item) => item.group))];
      expect(groups).toEqual([
        PALETTE_GROUPS.recentPosts,
        PALETTE_GROUPS.pages,
        PALETTE_GROUPS.actions,
      ]);
    });

    it('shows the post date as meta', () => {
      expect(items().find('Post 1').meta).toBe('Jan 05');
    });

    it('groups skills after posts and pages when searching', () => {
      const groups = [...new Set(items({ query: 'o' }).list.map((item) => item.group))];
      expect(groups).toEqual([
        PALETTE_GROUPS.posts,
        PALETTE_GROUPS.pages,
        PALETTE_GROUPS.skills,
        PALETTE_GROUPS.actions,
      ]);
    });
  });

  describe('theme action', () => {
    it.each(
      THEME_OPTIONS.map((theme, index) => [
        theme,
        THEME_OPTIONS[(index + 1) % THEME_OPTIONS.length],
      ]),
    )('from %s switches to the next option %s', (current, next) => {
      assert(current && next);
      const { run, setTheme } = items({ theme: current as ThemeOption });
      run(switchLabel(next as ThemeOption));
      expect(setTheme).toHaveBeenCalledWith(next);
    });
  });

  describe('filtering', () => {
    it('matches labels case-insensitively across all posts', () => {
      expect(items({ query: '  POST 6 ' }).labels).toEqual(['Post 6']);
    });

    it('returns every matching post, not just the recent ones', () => {
      const postLabels = posts.map((post) => post.title);
      expect(items({ query: 'post' }).labels).toEqual(expect.arrayContaining(postLabels));
    });

    it('finds a skill by name, labeled with its command', () => {
      expect(items({ query: 'grill' }).labels).toEqual(['/hb:grill']);
    });

    it('labels a skill without a command by its name', () => {
      expect(items({ query: 'domain' }).labels).toEqual(['domain-modeling']);
    });

    it('finds the theme action', () => {
      expect(items({ query: 'theme' }).labels).toEqual([switchLabel('light')]);
    });

    it('ranks a page whose label starts with the query above posts', () => {
      const readme = {
        slug: 'readme',
        title: 'Structuring a Better README for Your Projects',
        date: '2024-01-05',
        excerpt: '',
      };
      const { list, labels } = items({ query: 'proj', postList: [readme, ...posts] });
      expect(labels).toEqual(['Projects', readme.title]);
      expect(list[0]?.group).toBe(PALETTE_GROUPS.pages);
    });

    it('keeps posts first when no page label starts with the query', () => {
      expect(items({ query: 'ost 1' }).labels).toEqual(['Post 1']);
    });

    it('returns nothing when no label matches', () => {
      expect(items({ query: 'zzz' }).labels).toEqual([]);
    });
  });

  describe('running', () => {
    it.each([
      ['Home', '/'],
      ...NAV_LINKS.map(({ label, href }) => [label, href]),
      ['Post 3', '/posts/post-3'],
    ])('navigates to %s', (label, path) => {
      const { run, navigate } = items({ query: label });
      run(label);
      expect(navigate).toHaveBeenCalledWith(path);
    });

    it('opens the resume URL', () => {
      const assign = vi.fn();
      vi.stubGlobal('location', { assign });
      items().run('Resume');
      expect(assign).toHaveBeenCalledWith(siteConfig.resumeUrl);
    });

    it('navigates to a skill on the skills page', () => {
      const { list, navigate } = items({ query: 'grill' });
      list[0]?.run();
      expect(navigate).toHaveBeenCalledWith('/skills#flow-tab-grill');
    });

    it('copies the email address', () => {
      const writeText = vi.fn(() => Promise.resolve());
      vi.stubGlobal('navigator', { clipboard: { writeText } });
      items().run('Copy email address');
      expect(writeText).toHaveBeenCalledWith(siteConfig.author.email);
    });

    it('handles a denied clipboard', () => {
      let handled = false;
      vi.stubGlobal('navigator', {
        clipboard: {
          writeText: () => {
            const denied = Promise.reject(new Error('denied'));
            vi.spyOn(denied, 'catch').mockImplementation((onRejected) => {
              handled = true;
              return Promise.prototype.catch.call(denied, onRejected);
            });
            return denied;
          },
        },
      });
      items().run('Copy email address');
      expect(handled).toBe(true);
    });

    it('opens GitHub in a new tab', () => {
      const open = vi.fn(() => null);
      vi.stubGlobal('open', open);
      items().run('Open GitHub');
      expect(open).toHaveBeenCalledWith(siteConfig.social.github, '_blank', 'noopener');
    });
  });
});
