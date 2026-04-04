# Getting Started

## Baseline

- Node.js 22
- pnpm 10.6.2
- mise
- Docker and Docker Compose
- Dev Container support for standardized contributor environments

## Setup

1. Install `mise`.
2. Run `mise install`.
3. Run `corepack enable`.
4. Run `corepack prepare pnpm@10.6.2 --activate`.
5. Run `pnpm install`.
6. Review `.env.example`.
7. Start local infrastructure with `docker compose up -d`.
8. Generate the OpenAPI artifact with `pnpm openapi:generate`.
9. Validate the repository with `just check`.

## Working model

This repository is documentation-first and discipline-first. It is intended to become a durable engineering system of record, not merely a code dump.
