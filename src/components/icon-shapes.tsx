import type { ReactNode } from 'react';

export const ICON_SHAPES = {
  about: (
    <>
      <circle cx="12" cy="8" r="3.5" data-accent="soft" />
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c1.2-3.6 4-5.5 7-5.5s5.8 1.9 7 5.5" />
    </>
  ),
  agents: (
    <>
      <circle cx="18.5" cy="12" r="2" data-accent="fill" />
      <path d="M4 6c5 0 5 6 11 6" />
      <path d="M4 12h11" />
      <path d="M4 18c5 0 5-6 11-6" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  branch: (
    <>
      <circle cx="18" cy="8" r="2" data-accent="fill" />
      <circle cx="6" cy="5.5" r="2" />
      <circle cx="6" cy="18.5" r="2" />
      <path d="M6 7.5v9" />
      <path d="M18 10c0 4-6 3.5-11.5 7" />
    </>
  ),
  calendar: (
    <>
      <path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h12a2.5 2.5 0 0 1 2.5 2.5V10h-17Z" data-accent="soft" />
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
    </>
  ),
  code: (
    <>
      <path d="m8 7-5 5 5 5" />
      <path d="m16 7 5 5-5 5" />
      <path d="m13.5 5-3 14" data-accent="stroke" />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="2.5" data-accent="soft" />
      <rect x="8" y="8" width="12" height="12" rx="2.5" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6Z" data-accent="soft" />
      <path d="M14 4h6v6" />
      <path d="m20 4-9 9" />
      <path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
    </>
  ),
  home: (
    <>
      <path
        d="M5 10.5 12 5l7 5.5V19a1 1 0 0 1-1 1h-4v-5h-4v5H6a1 1 0 0 1-1-1z"
        data-accent="soft"
      />
      <path d="M5 10.5 12 5l7 5.5V19a1 1 0 0 1-1 1h-4v-5h-4v5H6a1 1 0 0 1-1-1z" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" data-accent="soft" />
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="m4 7.5 8 6 8-6" />
    </>
  ),
  monorepo: (
    <>
      <path d="M12 3.5 21 8l-9 4.5L3 8Z" data-accent="soft" />
      <path d="M12 3.5 21 8l-9 4.5L3 8Z" />
      <path d="m3 12.5 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </>
  ),
  posts: (
    <>
      <path d="M12 3 17 8 12 21 7 8Z" data-accent="soft" />
      <path d="M12 3 17 8 12 21 7 8Z" />
      <path d="M12 21v-8.5" />
      <circle cx="12" cy="11" r="1.3" />
    </>
  ),
  projects: (
    <>
      <path d="M12 3 20 7.5 12 12 4 7.5Z" data-accent="soft" />
      <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9Z" />
      <path d="M4 7.5 12 12l8-4.5" />
      <path d="M12 12v9" />
    </>
  ),
  resume: (
    <>
      <path d="M14 3v4h4Z" data-accent="soft" />
      <path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M14 3v4h4" />
      <path d="M9 12h6" />
      <path d="M9 16h4" />
    </>
  ),
  rss: (
    <>
      <circle cx="6" cy="18" r="1.8" data-accent="fill" />
      <path d="M5 5a14 14 0 0 1 14 14" />
      <path d="M5 11a8 8 0 0 1 8 8" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" data-accent="soft" />
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </>
  ),
  skills: (
    <>
      <path d="M15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5Z" data-accent="soft" />
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5Z" />
    </>
  ),
  tag: (
    <>
      <path
        d="M3.5 12.2V5A1.5 1.5 0 0 1 5 3.5h7.2l8.3 8.3a1.5 1.5 0 0 1 0 2.1l-6.4 6.4a1.5 1.5 0 0 1-2.1 0Z"
        data-accent="soft"
      />
      <path d="M3.5 12.2V5A1.5 1.5 0 0 1 5 3.5h7.2l8.3 8.3a1.5 1.5 0 0 1 0 2.1l-6.4 6.4a1.5 1.5 0 0 1-2.1 0Z" />
      <circle cx="8" cy="8" r="1.4" />
    </>
  ),
  terminal: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" data-accent="soft" />
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="m7 10 3 2.5L7 15" />
      <path d="M12.5 15H17" data-accent="stroke" />
    </>
  ),
  theme: (
    <>
      <path d="M12 4a8 8 0 0 1 0 16Z" data-accent="fill" />
      <circle cx="12" cy="12" r="8" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof ICON_SHAPES;

export const ICON_NAMES = Object.keys(ICON_SHAPES) as IconName[];
