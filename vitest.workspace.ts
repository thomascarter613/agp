import { defineWorkspace } from 'vitest/config';

export default defineWorkspace([
  {
    test: {
      name: 'repo',
      environment: 'node',
      include: [],
      passWithNoTests: true,
      coverage: {
        provider: 'v8',
        reporter: ['text', 'html', 'lcov']
      }
    }
  }
]);
