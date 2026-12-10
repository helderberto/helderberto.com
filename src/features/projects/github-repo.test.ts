import { describe, expect, it, vi } from 'vitest';
import { fetchGithubRepo, GITHUB_API_URL } from './github-repo';
import { GITHUB_OWNER } from './projects-catalog';

const dto = {
  name: 'grove',
  html_url: 'https://github.com/helderberto/grove',
  stargazers_count: 3,
  language: 'Go',
  pushed_at: '2026-12-10T09:48:48Z',
  extra: 'ignored',
};

function stubFetch(response: Partial<Response>) {
  const fetchMock = vi.fn().mockResolvedValue(response);
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

describe('fetchGithubRepo', () => {
  it('reads the repo from the GitHub API', async () => {
    const fetchMock = stubFetch({ ok: true, json: async () => dto });

    const repo = await fetchGithubRepo('grove');

    expect(fetchMock).toHaveBeenCalledWith(
      `${GITHUB_API_URL}/repos/${GITHUB_OWNER}/grove`,
      expect.objectContaining({
        headers: expect.objectContaining({ Accept: 'application/vnd.github+json' }),
      }),
    );
    expect(repo).toEqual({
      name: 'grove',
      html_url: dto.html_url,
      stargazers_count: 3,
      language: 'Go',
      pushed_at: dto.pushed_at,
    });
  });

  it('sends no token header by default', async () => {
    const fetchMock = stubFetch({ ok: true, json: async () => dto });

    await fetchGithubRepo('grove');

    expect(fetchMock.mock.calls[0]?.[1].headers).not.toHaveProperty('Authorization');
  });

  it('sends GITHUB_TOKEN when set', async () => {
    vi.stubEnv('GITHUB_TOKEN', 'secret');
    const fetchMock = stubFetch({ ok: true, json: async () => dto });

    await fetchGithubRepo('grove');

    expect(fetchMock.mock.calls[0]?.[1].headers).toHaveProperty('Authorization', 'Bearer secret');
  });

  it('rejects on an HTTP error such as a rate limit', async () => {
    stubFetch({ ok: false, status: 403 });

    await expect(fetchGithubRepo('grove')).rejects.toThrow('403');
  });

  it('rejects when the body has no star count', async () => {
    stubFetch({ ok: true, json: async () => ({ name: 'grove' }) });

    await expect(fetchGithubRepo('grove')).rejects.toThrow('grove');
  });

  it('rejects when the network fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));

    await expect(fetchGithubRepo('grove')).rejects.toThrow('offline');
  });
});
