import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    passWithNoTests: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      reportsDirectory: 'coverage',
      exclude: [
        '**/dist/**',
        '**/coverage/**',
        '**/.turbo/**',
        '**/*.d.ts',
        '**/node_modules/**'
      ]
    }
  }
});
