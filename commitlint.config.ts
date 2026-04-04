import type { UserConfig } from '@commitlint/types';

const scopes = [
  'repo',
  'docs',
  'planning',
  'architecture',
  'adr',
  'contracts',
  'api',
  'web',
  'admin',
  'member-portal',
  'cms',
  'governance',
  'auth',
  'db',
  'search',
  'infra',
  'docker',
  'ci',
  'deps',
  'security',
  'observability',
  'accessibility',
  'testing',
  'tooling',
] as const;

const config: UserConfig = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [2, 'always', [...scopes]],
    'scope-empty': [2, 'never'],
    'subject-empty': [2, 'never'],
    'type-enum': [
      2,
      'always',
      ['build', 'chore', 'ci', 'docs', 'feat', 'fix', 'perf', 'refactor', 'revert', 'security', 'test'],
    ],
  },
};

export default config;
