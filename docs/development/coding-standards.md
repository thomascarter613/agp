# Coding Standards

- prefer explicitness over cleverness
- use precise domain language
- encode invariants near the data and workflows they govern
- avoid ambiguous ownership and hidden side effects
- update documentation when assumptions or architecture change

## TypeScript standards

- strict TypeScript is mandatory
- avoid `any`
- prefer explicit state transitions and clear types
- distinguish static typing from runtime validation

## Repository standards

- Biome is the sole formatter and linter
- Vitest is the testing standard
- architecture-significant changes should update docs and, where appropriate, ADRs
- contract changes begin in TypeSpec, not in the generated OpenAPI artifact
