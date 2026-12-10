import type { GithubRepoDto, Project } from '@/types/project';
import type { ProjectMeta } from './projects-catalog';

export const NO_LANGUAGE = 'Other';

interface ToProjectOptions {
  meta: ProjectMeta;
  dto: GithubRepoDto;
}

export function toProject({ meta, dto }: ToProjectOptions): Project {
  return {
    name: meta.name,
    description: meta.description,
    topic: meta.topic,
    url: dto.html_url,
    language: dto.language ?? NO_LANGUAGE,
    stars: dto.stargazers_count,
    updated: dto.pushed_at,
  };
}
