import { render, screen, userEvent } from '@/lib/testing-library';
import { useTheme } from '@/lib/next-themes';
import { ThemeProvider } from './theme-provider';

function CurrentTheme() {
  const { theme, setTheme } = useTheme();
  return (
    <>
      <p>Theme is {theme}</p>
      <button type="button" onClick={() => setTheme('light')}>
        Light
      </button>
    </>
  );
}

describe('ThemeProvider', () => {
  afterEach(() => {
    document.cookie = 'theme=; path=/; max-age=0';
    localStorage.clear();
  });

  beforeEach(() => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({
        matches: false,
        addListener: vi.fn(),
        removeListener: vi.fn(),
      })),
    );
  });

  it('provides the theme to its children', () => {
    render(
      <ThemeProvider attribute="class" defaultTheme="dark">
        <CurrentTheme />
      </ThemeProvider>,
    );
    expect(screen.getByText('Theme is dark')).toBeInTheDocument();
    expect(document.documentElement).toHaveClass('dark');
  });

  it('shares the stored choice with the other subdomains', () => {
    localStorage.setItem('theme', 'dark');

    render(
      <ThemeProvider attribute="class" defaultTheme="system">
        <CurrentTheme />
      </ThemeProvider>,
    );

    expect(document.cookie).toContain('theme=dark');
  });

  it('shares a new choice with the other subdomains', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider attribute="class" defaultTheme="dark">
        <CurrentTheme />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Light' }));

    expect(document.cookie).toContain('theme=light');
  });
});
