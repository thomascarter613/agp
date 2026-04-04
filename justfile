set shell := ["bash", "-cu"]

default:
  @just --list

install:
  corepack enable
  corepack prepare pnpm@10.6.2 --activate
  pnpm install

dev:
  docker compose up -d
  pnpm --filter @ardtire/api dev

build:
  pnpm typecheck
  pnpm openapi:lint
  pnpm docs:lint

lint:
  pnpm lint

format:
  pnpm format

format-check:
  pnpm format:check

typecheck:
  pnpm typecheck

test:
  pnpm test

coverage:
  pnpm coverage

openapi-generate:
  pnpm openapi:generate

openapi-lint:
  pnpm openapi:lint

contracts-validate:
  pnpm openapi:lint

docs-validate:
  pnpm docs:lint

deps-validate:
  pnpm syncpack:lint
  pnpm knip

check:
  pnpm check

clean:
  rm -rf node_modules .turbo coverage dist apps/api/dist packages/*/dist

doctor:
  node --version
  pnpm --version
  docker --version
  docker compose version

compose-up:
  docker compose up -d

compose-down:
  docker compose down

compose-logs:
  docker compose logs -f

db-up:
  docker compose up -d postgres

db-down:
  docker compose stop postgres

db-reset:
  docker compose down -v
  docker compose up -d postgres

contracts-validate:
  pnpm openapi:lint

docs-validate:
  pnpm docs:lint

deps-validate:
  pnpm syncpack:lint
  pnpm knip

ci-local:
  pnpm check
