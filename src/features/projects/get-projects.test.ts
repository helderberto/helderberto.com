import { describe, expect, it, vi } from 'vitest';
import fallback from './github-fallback.json';
import { getProject, getProjects } from './get-projects';
import { PROJECT_CATALOG } from './projects-catalog';

function liveDto(name: string) {
  return {
    name,
    html_url: `https://github.com/helderberto/${name}`,
    stargazers_count: 999,
    language: 'Rust',
    pushed_at: '2026-12-09T00:00:00Z',
  };
}

function stubLive() {
  const fetchMock = vi.fn(async (url: string) => ({
    ok: true,
    json: async () => liveDto(url.split('/').pop() ?? ''),
  }));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

describe('getProjects', () => {
  it('returns every catalog project in order with live GitHub data', async () => {
    const fetchMock = stubLive();

    const projects = await getProjects();

    expect(projects.map(({ name }) => name)).toEqual(PROJECT_CATALOG.map(({ name }) => name));
    expect(fetchMock).toHaveBeenCalledTimes(PROJECT_CATALOG.length);
    expect(projects.every(({ stars, language }) => stars === 999 && language === 'Rust')).toBe(
      true,
    );
  });

  it('falls back to the committed data when the network fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));

    const projects = await getProjects();

    expect(projects).toHaveLength(PROJECT_CATALOG.length);
    expect(projects.map(({ stars }) => stars)).toEqual(
      PROJECT_CATALOG.map(
        ({ name }) => fallback.find((repo) => repo.name === name)?.stargazers_count,
      ),
    );
  });

  it('falls back per repo when only some requests fail', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) =>
        url.endsWith('/grove')
          ? { ok: false, status: 403 }
          : { ok: true, json: async () => liveDto(url.split('/').pop() ?? '') },
      ),
    );

    const projects = await getProjects();

    expect(projects.find(({ name }) => name === 'grove')?.language).toBe('Go');
    expect(projects.find(({ name }) => name === 'sandwright')?.language).toBe('Rust');
  });
});

describe('getProject', () => {
  it('finds one project by name', async () => {
    const fetchMock = stubLive();

    expect((await getProject('maximus'))?.name).toBe('maximus');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('returns undefined for an unknown name', async () => {
    stubLive();

    expect(await getProject('nope')).toBeUndefined();
  });
});
