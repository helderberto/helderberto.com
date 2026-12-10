import { act, render, screen } from '@/lib/testing-library';
import { describe, expect, it, vi } from 'vitest';
import { DeferredVercelScripts } from './deferred-vercel-scripts';

vi.mock('@vercel/analytics/react', () => ({
  Analytics: () => <span>Vercel Analytics</span>,
}));

vi.mock('@vercel/speed-insights/next', () => ({
  SpeedInsights: () => <span>Vercel Speed Insights</span>,
}));

describe('DeferredVercelScripts', () => {
  it('loads analytics and speed insights once the page has loaded', async () => {
    render(<DeferredVercelScripts />);

    expect(await screen.findByText('Vercel Analytics')).toBeInTheDocument();
    expect(screen.getByText('Vercel Speed Insights')).toBeInTheDocument();
  });

  it('holds both back until the load event', async () => {
    const readyState = vi.spyOn(document, 'readyState', 'get').mockReturnValue('loading');
    render(<DeferredVercelScripts />);
    await new Promise((resolve) => setTimeout(resolve));

    expect(screen.queryByText('Vercel Analytics')).not.toBeInTheDocument();
    expect(screen.queryByText('Vercel Speed Insights')).not.toBeInTheDocument();

    readyState.mockReturnValue('complete');
    act(() => {
      window.dispatchEvent(new Event('load'));
    });

    expect(await screen.findByText('Vercel Analytics')).toBeInTheDocument();
  });
});
