import type { GithubRepoDto, Project } from '@/types/project';
import type { ProjectMeta } from './projects-catalog';

export const NO_LANGUAGE = 'Other';
// Small counts make a project look weaker than showing none.
export const MIN_DOWNLOADS = 500;

interface ToProjectOptions {
  meta: ProjectMeta;
  dto: GithubRepoDto;
  downloads?: number | null;
}

export function toProject({ meta, dto, downloads = null }: ToProjectOptions): Project {
  return {
    name: meta.name,
    description: meta.description,
    topic: meta.topic,
    url: dto.html_url,
    language: dto.language ?? NO_LANGUAGE,
    stars: dto.stargazers_count,
    updated: dto.pushed_at,
    downloads: downloads !== null && downloads >= MIN_DOWNLOADS ? downloads : null,
  };
}
