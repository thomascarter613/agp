# Ardtire Governance Platform

A production-grade digital governance platform for the Ardtire Society, supporting membership governance, proposals, deliberation, voting, ratification, publication, and auditable institutional records.

## Purpose

This repository is the canonical monorepo for the Ardtire Governance Platform. It is being established with production-grade engineering discipline from the initial commit so that implementation can enter a controlled, documented, and operationally credible environment.

## Why it exists

The platform exists to support the Ardtire Society's formal governance lifecycle in software. It is intended to make official process legible, enforceable, auditable, and durable.

## Architecture

The platform is designed as a modular monolith with bounded contexts. That choice favors domain coherence, strong consistency, and simpler early operations.

## Added platform baselines

- Dev Containers for reproducible contributor environments
- shared OpenTelemetry bootstrap and trace propagation helpers in `packages/observability`
- TypeSpec contracts in `packages/contracts` as the source of truth for OpenAPI
- Checkov-based policy-as-code scanning in CI

## Tooling baseline

- Node.js 22
- pnpm 10.6.2
- Turborepo 2.5.0
- TypeScript 5.8.3
- mise
- Biome 1.9.4
- Vitest 3.1.1 with V8 coverage
- Dev Containers for reproducible contributor environments
- TypeSpec as the source of truth for the OpenAPI contract
- shared OpenTelemetry bootstrap and propagation utilities
- Checkov policy checks in CI
- Docker Compose with PostgreSQL, Keycloak, Meilisearch, and Mailpit

## Repository structure

- `.github/` repository governance and automation
- `apps/` runnable applications
- `packages/` shared packages
- `tooling/` shared repository tooling configuration
- `docs/` canonical documentation
- `turbo/` future generator support

## Start reading here

1. `docs/planning/vision.md`
2. `docs/architecture/overview.md`
3. `docs/architecture/constraints.md`
4. `docs/spec/functional-requirements.md`
5. `docs/api/openapi.yaml`
6. `docs/development/getting-started.md`
7. `packages/contracts/main.tsp`
8. `apps/api/src/index.ts`
9. `apps/api/test/health.integration.test.ts`

## Security

Security disclosures are handled privately. See `SECURITY.md`.

## License

This repository is proprietary. See `LICENSE`.

## Maintainer

Thomas J. Carter  
thomas.carter@appliedinnovationcorp.com  
https://www.ardtiresociety.org
