export const NPM_DOWNLOADS_API = 'https://api.npmjs.org/downloads/point/last-month';

export async function fetchMonthlyDownloads(pkg: string): Promise<number | null> {
  try {
    const response = await fetch(`${NPM_DOWNLOADS_API}/${pkg}`);
    if (!response.ok) {
      return null;
    }
    const body = await response.json();
    return typeof body?.downloads === 'number' ? body.downloads : null;
  } catch {
    return null;
  }
}
