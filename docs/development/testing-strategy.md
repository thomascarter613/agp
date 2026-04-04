# Testing Strategy

Testing exists to protect correctness, regression resistance, and workflow safety.

## Standards

- Vitest is the standard test runner
- V8 is the coverage provider
- repository validation includes lint, format check, typecheck, tests, docs lint, OpenAPI lint, knip, syncpack, and policy checks in CI

## Test layers

- unit tests for pure logic and rule evaluation
- integration tests for boundaries and workflow-critical paths
- contract validation for TypeSpec-generated API definitions and runtime behavior
