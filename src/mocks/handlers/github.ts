import { http, HttpResponse } from 'msw';
import type { GithubRepoDto } from '@/types/project';

export const GITHUB_REPO_URL = 'https://api.github.com/repos/:owner/:name';

export function buildGithubRepo(overrides: Partial<GithubRepoDto> = {}): GithubRepoDto {
  const name = overrides.name ?? 'grove';
  return {
    name,
    html_url: `https://github.com/helderberto/${name}`,
    stargazers_count: 999,
    language: 'Rust',
    pushed_at: '2026-12-09T00:00:00Z',
    ...overrides,
  };
}

// GitHub answers 415 without its media type, so a missing Accept header fails like the real API.
export const githubHandlers = [
  http.get(GITHUB_REPO_URL, ({ request, params }) => {
    if (request.headers.get('Accept') !== 'application/vnd.github+json') {
      return new HttpResponse(null, { status: 415 });
    }
    return HttpResponse.json(buildGithubRepo({ name: String(params.name) }));
  }),
];
