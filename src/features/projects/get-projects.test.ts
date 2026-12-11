import { http, HttpResponse } from 'msw';
import { GITHUB_REPO_URL, server } from '@/mocks';
import fallback from './github-fallback.json';
import { getProject, getProjects } from './get-projects';
import { PROJECT_CATALOG } from './projects-catalog';

describe('getProjects', () => {
  it('returns every catalog project in order with live GitHub data', async () => {
    const projects = await getProjects();

    expect(projects.map(({ name }) => name)).toEqual(PROJECT_CATALOG.map(({ name }) => name));
    expect(projects.every(({ stars, language }) => stars === 999 && language === 'Rust')).toBe(
      true,
    );
  });

  it('adds monthly downloads only to projects published on npm', async () => {
    const projects = await getProjects();

    expect(projects.map(({ name, downloads }) => [name, downloads])).toEqual(
      PROJECT_CATALOG.map(({ name, npm }) => [name, npm ? 1234 : null]),
    );
  });

  it('falls back to the committed data when the network fails', async () => {
    server.use(http.get(GITHUB_REPO_URL, () => HttpResponse.error()));

    const projects = await getProjects();

    expect(projects).toHaveLength(PROJECT_CATALOG.length);
    expect(projects.map(({ stars }) => stars)).toEqual(
      PROJECT_CATALOG.map(
        ({ name }) => fallback.find((repo) => repo.name === name)?.stargazers_count,
      ),
    );
  });

  it('falls back per repo when only some requests fail', async () => {
    server.use(
      http.get(GITHUB_REPO_URL, ({ params }) =>
        params.name === 'grove' ? new HttpResponse(null, { status: 403 }) : undefined,
      ),
    );

    const projects = await getProjects();

    expect(projects.find(({ name }) => name === 'grove')?.language).toBe('Go');
    expect(projects.find(({ name }) => name === 'sandwright')?.language).toBe('Rust');
  });
});

describe('getProject', () => {
  it('finds one project by name', async () => {
    expect((await getProject('maximus'))?.name).toBe('maximus');
  });

  it('returns undefined for an unknown name', async () => {
    expect(await getProject('nope')).toBeUndefined();
  });
});
