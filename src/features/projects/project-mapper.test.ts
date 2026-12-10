import type { GithubRepoDto } from '@/types/project';
import { describe, expect, it } from 'vitest';
import { NO_LANGUAGE, toProject } from './project-mapper';
import type { ProjectMeta } from './projects-catalog';

const meta: ProjectMeta = { name: 'maximus', description: 'Typed helpers.', topic: 'tooling' };
const dto: GithubRepoDto = {
  name: 'maximus',
  html_url: 'https://github.com/helderberto/maximus',
  stargazers_count: 16,
  language: 'TypeScript',
  pushed_at: '2026-12-03T17:13:57Z',
};

describe('toProject', () => {
  it('merges the curated copy with the GitHub numbers', () => {
    expect(toProject({ meta, dto })).toEqual({
      name: 'maximus',
      description: 'Typed helpers.',
      topic: 'tooling',
      url: dto.html_url,
      language: 'TypeScript',
      stars: 16,
      updated: dto.pushed_at,
    });
  });

  it('labels a repo without a language', () => {
    expect(toProject({ meta, dto: { ...dto, language: null } }).language).toBe(NO_LANGUAGE);
  });
});
