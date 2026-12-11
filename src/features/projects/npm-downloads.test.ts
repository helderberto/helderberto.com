import { http, HttpResponse } from 'msw';
import { NPM_DOWNLOADS_URL, server } from '@/mocks';
import { fetchMonthlyDownloads } from './npm-downloads';

describe('fetchMonthlyDownloads', () => {
  it('reads last month downloads for the package', async () => {
    server.use(
      http.get(NPM_DOWNLOADS_URL, ({ request }) =>
        request.url.endsWith('/last-month/use-tgl')
          ? HttpResponse.json({ downloads: 60 })
          : new HttpResponse(null, { status: 404 }),
      ),
    );

    expect(await fetchMonthlyDownloads('use-tgl')).toBe(60);
  });

  it('returns null when the request fails', async () => {
    server.use(http.get(NPM_DOWNLOADS_URL, () => HttpResponse.error()));

    expect(await fetchMonthlyDownloads('use-tgl')).toBeNull();
  });

  it('returns null on an error status or unexpected body', async () => {
    server.use(http.get(NPM_DOWNLOADS_URL, () => new HttpResponse(null, { status: 500 })));
    expect(await fetchMonthlyDownloads('use-tgl')).toBeNull();

    server.use(http.get(NPM_DOWNLOADS_URL, () => HttpResponse.json({ error: 'not found' })));
    expect(await fetchMonthlyDownloads('use-tgl')).toBeNull();
  });
});
