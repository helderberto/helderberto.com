import type { GithubRepoDto, Project } from '@/types/project';
import fallback from './github-fallback.json';
import { fetchGithubRepo } from './github-repo';
import { toProject } from './project-mapper';
import { PROJECT_CATALOG, type ProjectMeta } from './projects-catalog';

async function loadRepo({ name }: ProjectMeta): Promise<GithubRepoDto> {
  try {
    return await fetchGithubRepo(name);
  } catch {
    return fallback.find((repo) => repo.name === name) as GithubRepoDto;
  }
}

export async function getProjects(): Promise<Project[]> {
  return Promise.all(
    PROJECT_CATALOG.map(async (meta) => toProject({ meta, dto: await loadRepo(meta) })),
  );
}

export async function getProject(name: string): Promise<Project | undefined> {
  const meta = PROJECT_CATALOG.find((entry) => entry.name === name);
  return meta && toProject({ meta, dto: await loadRepo(meta) });
}
