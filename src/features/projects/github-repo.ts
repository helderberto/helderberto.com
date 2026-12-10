import type { GithubRepoDto } from '@/types/project';
import { GITHUB_OWNER } from './projects-catalog';

export const GITHUB_API_URL = 'https://api.github.com';

function requestHeaders() {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export async function fetchGithubRepo(name: string): Promise<GithubRepoDto> {
  const response = await fetch(`${GITHUB_API_URL}/repos/${GITHUB_OWNER}/${name}`, {
    headers: requestHeaders(),
  });
  if (!response.ok) {
    throw new Error(`GitHub ${response.status} for ${name}`);
  }
  const body = await response.json();
  if (typeof body?.stargazers_count !== 'number') {
    throw new Error(`Unexpected GitHub response for ${name}`);
  }
  return {
    name: body.name,
    html_url: body.html_url,
    stargazers_count: body.stargazers_count,
    language: body.language,
    pushed_at: body.pushed_at,
  };
}
