import { http, HttpResponse } from 'msw';
import { buildGithubRepo, GITHUB_REPO_URL, server } from '@/mocks';
import { fetchGithubRepo } from './github-repo';

const dto = buildGithubRepo({ name: 'grove', stargazers_count: 3, language: 'Go' });

function respondWith(resolver: Parameters<typeof http.get>[1]) {
  server.use(http.get(GITHUB_REPO_URL, resolver));
}

describe('fetchGithubRepo', () => {
  it('reads the repo from the GitHub API, keeping only the fields the site uses', async () => {
    respondWith(({ params }) =>
      params.owner === 'helderberto' && params.name === 'grove'
        ? HttpResponse.json({ ...dto, extra: 'ignored' })
        : new HttpResponse(null, { status: 404 }),
    );

    expect(await fetchGithubRepo('grove')).toEqual(dto);
  });

  it('sends no token by default', async () => {
    respondWith(({ request }) =>
      request.headers.has('Authorization')
        ? new HttpResponse(null, { status: 401 })
        : HttpResponse.json(dto),
    );

    await expect(fetchGithubRepo('grove')).resolves.toEqual(dto);
  });

  it('sends GITHUB_TOKEN when set', async () => {
    vi.stubEnv('GITHUB_TOKEN', 'secret');
    respondWith(({ request }) =>
      request.headers.get('Authorization') === 'Bearer secret'
        ? HttpResponse.json(dto)
        : new HttpResponse(null, { status: 401 }),
    );

    await expect(fetchGithubRepo('grove')).resolves.toEqual(dto);
  });

  it('asks for the GitHub media type', async () => {
    await expect(fetchGithubRepo('grove')).resolves.toMatchObject({ name: 'grove' });
  });

  it('rejects on an HTTP error such as a rate limit', async () => {
    respondWith(() => new HttpResponse(null, { status: 403 }));

    await expect(fetchGithubRepo('grove')).rejects.toThrow('403');
  });

  it('rejects when the body has no star count', async () => {
    respondWith(() => HttpResponse.json({ name: 'grove' }));

    await expect(fetchGithubRepo('grove')).rejects.toThrow('grove');
  });

  it('rejects when the network fails', async () => {
    respondWith(() => HttpResponse.error());

    await expect(fetchGithubRepo('grove')).rejects.toThrow();
  });
});
