import { http, HttpResponse } from 'msw';

export const NPM_DOWNLOADS_URL = 'https://api.npmjs.org/downloads/point/last-month/*';

export const npmHandlers = [
  http.get(NPM_DOWNLOADS_URL, () => HttpResponse.json({ downloads: 1234 })),
];
