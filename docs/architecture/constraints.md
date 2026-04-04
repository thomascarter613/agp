# Constraints

## Product constraints

- The platform is for formal governance, not generic community interaction.
- Governance outcomes must be institutionally legible and auditable.
- Publication must reflect authoritative state rather than informal communication.

## Technical constraints

- Initial deployment posture is self-hosted.
- The architecture begins as a modular monolith.
- Node.js 22 and pnpm 10.6.2 are the JavaScript runtime baseline.
- Biome is the sole formatter and linter.
- Vitest with V8 coverage is the testing standard.
- Docker Compose provides the initial integration runtime.
- TypeSpec is the source of truth for the OpenAPI contract.
- OpenAPI is the canonical contract format for service interfaces.

## Governance constraints

- finalized records must be immutable except by sanctioned supersession
- outcome computation must be traceable to explicit rule versions
- sensitive actions require controlled authentication and authorization boundaries

## Organizational constraints

- the repository is proprietary
- early work prioritizes architecture, discipline, and traceability over feature breadth
