# thomascarter613/agp

The Ardtire Governance Platform is a production-grade digital governance monorepo for the Ardtire Society, built to make the organization's formal governance lifecycle — spanning membership, proposals, deliberation, voting, ratification, and institutional records — legible, enforceable, auditable, and durable in software.

---

## System Purpose and Architecture

The platform exists to formalize the Ardtire Society's governance processes in a software system with strong consistency and operational credibility. Rather than distributing logic across loosely coupled microservices, the repository's `README.md` explicitly describes the architectural choice as a **modular monolith with bounded contexts**. This decision prioritizes domain coherence and simplified early operations over the operational complexity that distributed services would introduce at this stage of institutional adoption. The bounded-context model means that each governance domain — membership, proposals, voting, ratification — is structurally separated within the codebase while sharing a single deployment unit.

The platform is organized as a Turborepo-managed monorepo with three primary workspace categories: `apps/` for runnable application services, `packages/` for shared internal libraries, and `tooling/` for shared developer configuration. A single top-level `package.json` orchestrates the full workspace, enforcing consistent Node.js 22 and pnpm 10.6.2 versions via the `engines` field. This structure ensures that all contributors, regardless of machine configuration, work within identical runtime and tooling constraints — a requirement for a system that is intended to become an official institutional record.

The infrastructure layer is defined in `docker-compose.yml` and provides four backing services: PostgreSQL 16 for relational data persistence, Keycloak 26 for identity and access management, Meilisearch v1.12 for full-text search, and Mailpit v1.20 for local email testing. These services cover the full surface area of the governance lifecycle: structured data storage, authenticated access control, searchable institutional archives, and notification delivery.

```mermaid
flowchart TD
    A[apps/api] --> B[packages/shared]
    A --> C[packages/observability]
    A --> D[packages/contracts]
    D --> E[docs/api/openapi.yaml]
    A --> F[PostgreSQL]
    A --> G[Keycloak]
    A --> H[Meilisearch]
    A --> I[Mailpit]
```

---

## Monorepo Package Structure

The workspace is composed of eight distinct packages, each with a clearly scoped responsibility. The `apps/api` service is the sole runnable application at this stage, built with Hono and served via `@hono/node-server`. The `packages/contracts` package is the TypeSpec source of truth for the API contract, compiling to `docs/api/openapi.yaml` via the `pnpm openapi:generate` script. The `packages/observability` package provides shared OpenTelemetry bootstrap and trace propagation helpers that the API service consumes. The `packages/shared` package holds shared constants and contract-aligned models, exported directly from TypeScript source without a separate build step (`"exports": { ".": "./src/index.ts" }`).

The `tooling/` directory contains three configuration packages: `@ardtire/tsconfig` for the shared TypeScript base configuration, `@ardtire/vitest-config` for shared Vitest configuration, and compatibility stubs `@ardtire/eslint-config` and `@ardtire/prettier-config`. The latter two are explicitly noted in their `package.json` descriptions as retained only to satisfy a required initial repository tree — Biome is the authoritative linter and formatter. This transparency about stub packages is consistent with the repository's stated goal of operational credibility from the first commit.

| Package | Type | Purpose |
|---|---|---|
| `@ardtire/api` | Application | Hono-based API service |
| `@ardtire/contracts` | Library | TypeSpec API contract source |
| `@ardtire/observability` | Library | OpenTelemetry bootstrap and propagation |
| `@ardtire/shared` | Library | Shared constants and domain models |
| `@ardtire/tsconfig` | Tooling | Shared TypeScript configuration |
| `@ardtire/vitest-config` | Tooling | Shared Vitest configuration |
| `@ardtire/eslint-config` | Stub | Compatibility stub (Biome is authoritative) |
| `@ardtire/prettier-config` | Stub | Compatibility stub (Biome is authoritative) |

Turborepo orchestrates task execution across the workspace. The root `build` script runs `pnpm openapi:generate` first (compiling the TypeSpec contract to OpenAPI), then delegates to `turbo run build` with `--filter=!@ardtire/contracts` to avoid a double-compile cycle. The `test` script similarly enumerates each package explicitly via `--filter` flags, giving fine-grained control over which packages participate in the test run.

---

## API Contract and TypeSpec Pipeline

The API contract pipeline is a deliberate single-source-of-truth architecture enforced by tooling and documented policy. The `packages/contracts` package contains a TypeSpec definition (`main.tsp`) that is compiled by the TypeSpec compiler (`@typespec/compiler@0.80.0`) using the `@typespec/http`, `@typespec/rest`, and `@typespec/openapi3` plugins. The build output is `docs/api/openapi.yaml`, which is then linted by Redocly CLI (`@redocly/cli@1.34.2`) as part of the `pnpm openapi:lint` script.

The `docs/api/README.md` makes the policy explicit with a firm rule: `docs/api/openapi.yaml` must never be hand-edited. All contract changes flow through `packages/contracts/main.tsp`, and the artifact is regenerated with `pnpm openapi:generate`. This prevents the common drift problem where a generated OpenAPI document diverges from the model that generated it because engineers make expedient edits to the artifact rather than the source. For a governance platform where the API contract has institutional significance, this discipline is foundational.

```mermaid
sequenceDiagram
    participant Dev as Developer
    participant TSP as packages/contracts/main.tsp
    participant Compiler as TypeSpec Compiler
    participant OAS as docs/api/openapi.yaml
    participant Lint as Redocly CLI

    Dev->>TSP: edits contract model
    Dev->>Compiler: pnpm openapi:generate
    Compiler->>OAS: emits openapi.yaml
    Dev->>Lint: pnpm openapi:lint
    Lint->>OAS: validates document
```

The full `pnpm check` script integrates the contract pipeline into the repository's quality gate. It sequences Biome linting, Biome format checking, TypeScript typechecking, OpenAPI linting, Markdown linting, Knip dead-code analysis, Syncpack dependency version consistency checking, and the full test suite. This means a contributor cannot pass the quality gate with a stale or invalid contract artifact.

---

## Observability Architecture

The `packages/observability` package provides a structured, reusable OpenTelemetry integration layer that the API service imports as a workspace dependency. Its `package.json` defines three distinct named exports: the root `.` export at `dist/index.js`, a `./node` export at `dist/node.js`, and a `./propagation` export at `dist/propagation.js`. This three-way export structure separates initialization concerns (bootstrapping the OpenTelemetry SDK), environment-specific node setup, and trace context propagation utilities, so consuming packages can import only what they need.

The package depends on `@opentelemetry/api@1.9.0` and `@opentelemetry/sdk-node@0.214.0`. The SDK version (0.214.0) is notably in the `0.x` experimental range, which is the current state of the OpenTelemetry Node.js SDK's semantic conventions. The API package (`1.9.0`) is stable and provides the stable-surface instrumentation interfaces. This pairing — stable API, experimental SDK — is the correct production pattern for OpenTelemetry Node.js integrations at this point in the ecosystem's maturity.

The `apps/api` service declares `@ardtire/observability` as a runtime dependency (not devDependency), confirming that the observability bootstrap runs in the production process. This is consistent with the platform's stated requirement for auditable institutional records: distributed trace data is essential for investigating the provenance of governance actions. The `@opentelemetry/api` package appears in both `apps/api/package.json` and `packages/observability/package.json` at the same version (`1.9.0`), indicating that version alignment is being maintained deliberately.

---

## Development Infrastructure and CI Discipline

The development environment is managed at multiple levels. The `.devcontainer` directory provides Dev Container configuration for fully reproducible contributor environments — any engineer opening the repository in a supporting editor will receive an identical, pre-configured workspace. The `mise` tool manages language runtime versions at the project level, complementing the `engines` field in `package.json` that enforces Node.js 22 and pnpm 10.6.2 at the package manager level. Together these controls eliminate "works on my machine" failure modes that would be particularly damaging for a system with governance accountability requirements.

Git hooks are managed by Lefthook (`lefthook@1.10.10`), installed automatically by the `prepare` script. Commit message discipline is enforced by `@commitlint/cli` with the `@commitlint/config-conventional` preset. The `commitlint.config.ts` file (referenced in the root `tsconfig.json` include path) provides the configuration. Conventional commit enforcement means the repository's commit history is machine-readable, which supports automated changelog generation and release automation via the `.changeset` directory.

The `.github/` directory is described in its own `README.md` as the repository's collaboration and automation contract, covering CI, release automation, security analysis, dependency review, pull request hygiene, stale issue management, and ownership rules. The `README.md` explicitly notes that these files are operationally significant and should be changed deliberately. Checkov-based policy-as-code scanning is integrated into CI, providing infrastructure-as-code security analysis of the `docker-compose.yml` and any future Terraform or Kubernetes manifests. Syncpack (`syncpack@13.0.2`) enforces dependency version consistency across the monorepo's workspace packages, preventing version skew between workspaces from creating hidden incompatibilities.

```mermaid
graph TB
    A[git commit] --> B[commitlint hook]
    B --> C[Lefthook pre-push]
    C --> D[biome check]
    C --> E[tsc typecheck]
    C --> F[vitest run]
    G[PR opened] --> H[GitHub Actions CI]
    H --> I[pnpm check]
    H --> J[Checkov policy scan]
    H --> K[dependency review]
```

---

## Infrastructure Services and Environment Configuration

The `docker-compose.yml` defines a complete local development infrastructure stack with four services, each mapped to a distinct port range. PostgreSQL listens on the standard `5432`, Keycloak on `8080`, Meilisearch on `7700`, and Mailpit exposes both an SMTP port (`1025`) and a web UI (`8025`). PostgreSQL is configured with a health check using `pg_isready`, and Keycloak's `depends_on` condition is set to `service_healthy` — meaning Keycloak will not start until PostgreSQL passes its readiness probe. This ordering prevents a common race condition in containerized development environments where a dependent service attempts to connect before the database is ready to accept connections.

Keycloak is configured in `start-dev` mode with `KC_HTTP_ENABLED: "true"` and `KC_PROXY_HEADERS: xforwarded`, making it suitable for local development behind a reverse proxy. The `KC_DB` configuration points Keycloak to the same PostgreSQL instance used by the application, using a separate credential set (`KEYCLOAK_DB_USERNAME`, `KEYCLOAK_DB_PASSWORD`) from the application's database credentials, even though both default to `ardtire` in the local environment. This credential separation prepares the configuration for production environments where Keycloak and the application database should have distinct access controls.

The `.env.example` file documents all required environment variables across all services: application runtime configuration (`NODE_ENV`, `APP_NAME`, `APP_VERSION`, `API_PORT`), PostgreSQL credentials, Keycloak admin and database credentials, the Meilisearch master key, and Mailpit port configuration. The `MEILI_MASTER_KEY` default value of `change-this-in-real-environments` is an explicit reminder embedded in the configuration itself that this value must be rotated before any non-local deployment. The `MEILI_NO_ANALYTICS: "true"` flag in the compose file disables Meilisearch telemetry for privacy-conscious local development.

| Service | Image | Port(s) | Purpose |
|---|---|---|---|
| PostgreSQL | `postgres:16-alpine` | 5432 | Relational data persistence |
| Keycloak | `keycloak/keycloak:26.1` | 8080 | Identity and access management |
| Meilisearch | `getmeili/meilisearch:v1.12` | 7700 | Full-text search |
| Mailpit | `axllent/mailpit:v1.20` | 1025, 8025 | Local SMTP and email UI |

---

## API Service Implementation

The `apps/api` service is built on Hono (`hono@4.7.4`), a lightweight, edge-compatible web framework, served in Node.js via `@hono/node-server@1.13.8`. The `package.json` `type` field is set to `"module"`, making the service a native ES module project. The development server runs with `tsx watch src/server.ts`, using `tsx@4.19.3` for TypeScript execution without a separate compilation step. The production entry point is `src/server.ts` (via `tsx src/server.ts`), while `src/index.ts` is referenced in the README as the starting point for reading the codebase.

The TypeScript configuration for `apps/api` extends the shared `tooling/tsconfig/base.json` and adds `"lib": ["ES2023", "DOM"]` and `"types": ["node"]`, which is the standard configuration for a Hono application running in Node.js — the DOM lib is included because Hono's type definitions reference Web API interfaces like `Request` and `Response`. The `test/` directory is included in the `tsconfig.json` include paths alongside `src/`, meaning test files are type-checked as part of the project. The README references `apps/api/test/health.integration.test.ts` as a reading entry point, indicating that the integration test suite for the health endpoint is established and representative of the testing patterns used across the service.

The `yaml@2.7.1` package appears as a devDependency in `apps/api/package.json`. Given the role of `docs/api/openapi.yaml` in the contract pipeline, this dependency likely supports test utilities or tooling scripts that parse or validate the OpenAPI document at test time. The API service depends on `@ardtire/shared` and `@ardtire/observability` as workspace dependencies, establishing the runtime dependency graph: the API layer consumes the shared domain models and the observability bootstrap, keeping infrastructure and domain concerns out of the application package itself.