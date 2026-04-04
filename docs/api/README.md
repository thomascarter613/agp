# API Contract Source of Truth

The OpenAPI document in this directory is generated from the TypeSpec contract in `packages/contracts`.

## Rules

- Do not hand-edit `docs/api/openapi.yaml`.
- Make contract changes in `packages/contracts/main.tsp`.
- Regenerate the OpenAPI artifact with `pnpm openapi:generate`.

## Why

This prevents contract drift between the source contract model and the published API description.
