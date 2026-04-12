# Getting Started with thomascarter613/agp

This guide walks you through setting up a local development environment for the Ardtire Governance Platform — a production-grade digital governance monorepo built with Node.js, TypeScript, and Hono. By the end, you will have all services running locally, the API server responding, and the full toolchain operational for contribution.

---

## Prerequisites

Install and verify all of the following before proceeding.

### Required Software

| Tool | Version | Notes |
|---|---|---|
| **Node.js** | `22.x` | Enforced by `engines` in `package.json` |
| **pnpm** | `10.6.2` | Exact version enforced by `packageManager` field |
| **Docker** | Latest stable | Required for PostgreSQL, Keycloak, Meilisearch, Mailpit |
| **Docker Compose** | v2 (`docker compose`) | Bundled with Docker Desktop; verify with `docker compose version` |
| **Git** | Any recent version | — |
| **mise** *(recommended)* | Latest | Manages Node.js and tool versions automatically |

### Optional but Recommended

- **Dev Containers** support in VS Code (via the Remote - Containers extension) — a fully configured container environment is included in the repository.

### System Requirements

- **OS**: macOS, Linux, or Windows with WSL2
- **RAM**: 4 GB minimum; 8 GB recommended (Keycloak and PostgreSQL are memory-hungry in dev mode)
- **Disk**: ~2 GB free for Docker images and `node_modules`

### Account Setup

No external accounts are required for local development. The Docker Compose stack provides all backing services. Default credentials are defined in `.env.example` and are suitable for local use only.

---

## Installation

```bash
git clone https://github.com/thomas-j-carter/ardtire-governance-platform.git
cd ardtire-governance-platform
```

---

## Quick Setup

### 1. Install the correct Node.js version

If you are using **mise**:

```bash
mise install
```

If you are managing Node.js manually, ensure `node --version` reports `v22.x` before continuing.

### 2. Install pnpm

```bash
corepack enable
corepack prepare pnpm@10.6.2 --activate
```

Verify:

```bash
pnpm --version
# 10.6.2
```

### 3. Install all dependencies

```bash
pnpm install
```

This installs workspace dependencies for all packages under `apps/`, `packages/`, and `tooling/`.

### 4. Configure environment variables

Copy the example environment file:

```bash
cp .env.example .env
```

The defaults in `.env.example` are sufficient for local development. Key variables:

| Variable | Default | Purpose |
|---|---|---|
| `API_PORT` | `3000` | Port the API server listens on |
| `POSTGRES_DB` | `ardtire` | PostgreSQL database name |
| `POSTGRES_USER` | `ardtire` | PostgreSQL user |
| `POSTGRES_PASSWORD` | `ardtire` | PostgreSQL password |
| `KEYCLOAK_ADMIN` | `admin` | Keycloak admin username |
| `KEYCLOAK_ADMIN_PASSWORD` | `admin` | Keycloak admin password |
| `MEILI_MASTER_KEY` | `change-this-in-real-environments` | Meilisearch master key |

> **Important:** Never use these default credentials outside of local development.

### 5. Start backing services

```bash
docker compose up -d
```

This starts four services:

- **PostgreSQL 16** on `localhost:5432`
- **Keycloak 26.1** on `localhost:8080` (depends on PostgreSQL becoming healthy)
- **Meilisearch v1.12** on `localhost:7700`
- **Mailpit v1.20** SMTP on `localhost:1025`, UI on `localhost:8025`

Wait for all containers to reach a healthy/running state:

```bash
docker compose ps
```

### 6. Generate the OpenAPI contract

The OpenAPI document at `docs/api/openapi.yaml` is generated from the TypeSpec source in `packages/contracts/main.tsp`. This step is required before the build or tests will succeed.

```bash
pnpm openapi:generate
```

### 7. Build all packages

```bash
pnpm build
```

This runs `openapi:generate` first, then builds all workspace packages via Turborepo, excluding `@ardtire/contracts` from the second pass (it was already compiled in the generate step).

### 8. Start the development server

```bash
pnpm dev
```

This starts Docker Compose (idempotent if already running) and launches the API server in watch mode using `tsx watch`. The API server listens on `http://localhost:3000` by default.

---

## Verifying the Installation

### Health check

Once the dev server is running, confirm the API is responding:

```bash
curl http://localhost:3000/health
```

You should receive a `200 OK` response. The health endpoint is covered by an integration test at `apps/api/test/health.integration.test.ts`.

### Run the test suite

```bash
pnpm test
```

This generates the OpenAPI artifact first, then runs Vitest across all workspace packages (`@ardtire/api`, `@ardtire/shared`, `@ardtire/observability`, and the tooling packages).

### Run coverage for the API

```bash
pnpm coverage
```

This runs Vitest with V8 coverage for `@ardtire/api`.

### Run the full quality check

```bash
pnpm check
```

This runs, in order: Biome lint, Biome format check, TypeScript typecheck, OpenAPI lint via Redocly, Markdown lint, Knip dead-code detection, Syncpack dependency consistency, and the full test suite. All checks must pass before a pull request is mergeable.

---

## Development Environment

### Key Directories

| Path | Contents |
|---|---|
| `apps/api/` | The Hono-based API application (`src/`, `test/`) |
| `packages/contracts/` | TypeSpec source (`main.tsp`) — authoritative API contract |
| `packages/observability/` | Shared OpenTelemetry bootstrap and trace propagation helpers |
| `packages/shared/` | Shared constants and contract-aligned models |
| `tooling/` | Shared `tsconfig`, `vitest-config`, and compatibility packages |
| `docs/` | Architecture, planning, spec, and API documentation |
| `.github/` | CI workflows, security scanning, PR hygiene, and CODEOWNERS |

### Development Commands Reference

```bash
# Start the full dev environment (Docker + API watch server)
pnpm dev

# Lint all source files
pnpm lint

# Auto-format all source files
pnpm format

# Type-check all packages
pnpm typecheck

# Regenerate docs/api/openapi.yaml from TypeSpec source
pnpm openapi:generate

# Lint the OpenAPI document with Redocly
pnpm openapi:lint

# Lint all Markdown files
pnpm docs:lint
```

### Important Contract Rule

Do **not** hand-edit `docs/api/openapi.yaml`. All API contract changes must be made in `packages/contracts/main.tsp`, then regenerated:

```bash
pnpm openapi:generate
```

This prevents drift between the TypeSpec source model and the published API description.

---

## Next Steps

- **Architecture overview**: `docs/architecture/overview.md`
- **Functional requirements**: `docs/spec/functional-requirements.md`
- **API contract source**: `packages/contracts/main.tsp`
- **API entry point**: `apps/api/src/index.ts`
- **Constraints and decisions**: `docs/architecture/constraints.md`
- **Vision document**: `docs/planning/vision.md`

### Troubleshooting

- **Port conflicts**: If `5432`, `8080`, `7700`, `1025`, or `8025` are in use, stop the conflicting process or adjust the Docker Compose port mappings.
- **Keycloak failing to start**: It depends on PostgreSQL reaching a healthy state. Run `docker compose ps` and wait for the `postgres` container to show `healthy` before Keycloak will initialize.
- **`pnpm install` fails**: Confirm `pnpm --version` is exactly `10.6.2`. Corepack enforces this via the `packageManager` field in `package.json`.
- **OpenAPI generation errors**: Run `pnpm --filter @ardtire/contracts build` directly to see TypeSpec compiler output in isolation.
- **Security disclosures**: Do not open public issues. See `SECURITY.md` for the private disclosure process.