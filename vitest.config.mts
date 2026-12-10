import { reactApp } from '@helderberto/vitest-config/react-app';
import react from '@vitejs/plugin-react';
import { configDefaults, defineConfig, mergeConfig } from 'vitest/config';

export default mergeConfig(
  reactApp,
  defineConfig({
    plugins: [react()],
    resolve: { tsconfigPaths: true },
    test: {
      exclude: [...configDefaults.exclude, '.claude/**'],
      setupFiles: ['./vitest.setup.ts'],
      coverage: {
        include: ['src/**/*.{ts,tsx}'],
        exclude: ['src/**/*.test.{ts,tsx}', 'src/**/*.d.ts'],
        reporter: ['text', 'html', 'lcov', 'json-summary'],
        thresholds: {
          lines: 80,
          functions: 80,
          branches: 80,
          statements: 80,
        },
      },
    },
  }),
);
