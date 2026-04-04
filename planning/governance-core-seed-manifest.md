---
title: Fat v1 Governance Core Seed Manifest
status: canonical
intended_repo_path: docs/manifests/00-fat-v1-governance-core-seed-manifest.md
scope: fat-v1-first-governance-slice
owner: architecture
change_control: supersede_only
---

# Fat v1 Governance Core Seed Manifest

## 1. Purpose

This file freezes the first manifest batch that will encode the canonical semantics already defined for the Ardtire Platform fat v1 MVP into repo artifacts.

This manifest is normative for write order, dependency order, and file purpose.

No file in this batch may contradict the frozen first-slice authority map, minimum canonical vocabulary, rule pack, state machines, provenance model, or derived backend/schema/API/surface-boundary decisions.

---

## 2. Governing method

The governing method for this batch is fixed:

1. institution-first canonical modeling
2. end-to-end governance slice proving
3. architecture derived from institutional semantics, not from tools, frameworks, or UI convenience

Any file that reverses that order is non-canonical.

---

## 3. What this manifest encodes

This manifest binds the following already-settled semantic layers into a strict repo write sequence:

- authority mapping across all fat v1 surfaces and artifact classes
- minimum canonical vocabulary for the first governance slice
- first-slice rule pack for standing, eligibility, quorum, thresholds, certification, ratification, and publication
- canonical state machines for membership, proposal, ballot, certification, publication, and supersession
- provenance and audit field requirements for every consequential transition
- derived canonical backend, relational schema, API contract, and surface boundaries

This batch is the minimum repo encoding required before implementation files may safely proliferate.

---

## 4. Strict write order

The following files are the first manifest batch.

| Order | Repo path | Status | Type | Purpose | May depend on |
|---|---|---|---|---|---|
| 01 | `docs/domain/00-canonical-governance-contract.md` | canonical | domain contract | Consolidate the first-slice institutional model into one normative contract file | this manifest only |
| 02 | `docs/domain/01-authority-map.md` | canonical | domain spec | Freeze surface-by-artifact authority assignments | 00 |
| 03 | `docs/domain/02-minimum-canonical-vocabulary.md` | canonical | domain spec | Freeze canonical terms, forbidden synonyms, and outcome vocabulary | 00 |
| 04 | `docs/domain/03-first-slice-rule-pack.md` | canonical | rule spec | Freeze first-slice rules and provisional numerical defaults marked for later constitutional lock | 00, 01, 02 |
| 05 | `docs/domain/04-state-machines.md` | canonical | lifecycle spec | Freeze states, guards, effects, invalid transitions, and terminal states | 00, 01, 02, 03 |
| 06 | `docs/domain/05-transition-event-model.md` | canonical | provenance spec | Freeze the canonical consequential-transition event model and audit payload | 00, 01, 02, 03, 04 |
| 07 | `docs/architecture/00-canonical-backend-and-surface-boundaries.md` | canonical | architecture spec | Freeze backend ownership, bounded surfaces, and write-authority boundaries | 00, 01, 02, 03, 04, 05, 06 |
| 08 | `docs/data/00-relational-model.md` | canonical | data spec | Freeze relational entities, keys, constraints, append-heavy history model, and integrity rules | 00, 01, 02, 03, 04, 05, 06, 07 |
| 09 | `docs/api/00-governance-core-openapi-contract.md` | canonical | api spec | Freeze command-style API contract and read-model boundaries | 00, 01, 02, 03, 04, 05, 06, 07, 08 |
| 10 | `docs/security/00-governance-access-control-model.md` | canonical | security spec | Freeze RBAC + standing-aware authorization + step-up rules | 00, 01, 02, 03, 04, 05, 06, 07 |
| 11 | `docs/operations/00-publication-and-supersession-runbook.md` | canonical | operations spec | Freeze operator-facing rules for publication, correction, and supersession-safe handling | 00, 01, 02, 03, 04, 05, 06, 07, 08 |
| 12 | `packages/contracts/src/governance-core.ts` | implementation-facing canonical contract | code | Encode stable domain enums, IDs, command names, event names, and cross-surface contract types | 00 through 11 |
| 13 | `packages/contracts/src/governance-core.openapi.yaml` | implementation-facing canonical contract | code/spec | Encode the canonical API contract as source of truth for generated clients and validation | 00 through 12 |

---

## 5. Dependency rules

The following dependency rules are mandatory:

1. File `00-canonical-governance-contract.md` must be written before any other file in this batch.
2. No lifecycle, schema, API, or code contract file may invent terms not frozen in the vocabulary file.
3. No architecture, data, or API file may assign write authority to a surface that the authority map does not authorize.
4. No schema or API file may collapse certification, ratification, publication, and supersession into one generic approval concept.
5. No implementation-facing contract may introduce transitions that do not exist in the frozen state machines.
6. No consequential command may exist without a corresponding transition-event provenance model.
7. No public or CMS-facing file may become a source of truth for governance outcomes.
8. No file in this batch may permit in-place mutation of finalized canonical records.

---

## 6. File acceptance criteria

A file in this batch is acceptable only if all of the following are true:

- it uses canonical first-slice terms exactly
- it respects the locked authority boundaries
- it preserves distinction between draft, certified, ratified, published, archived, and superseded states
- it defines explicit guards and effects where state changes occur
- it preserves provenance and auditability for every consequential transition
- it is consistent with the first proving slice:
  `standing-qualified member -> proposal -> review/deliberation -> ballot -> tally -> certification -> ratification if required -> publication -> immutable record chain`

Any file failing one of these conditions must be revised before the next file is written.

---

## 7. Explicit non-methods

The following are forbidden as starting points for this batch:

- CMS-first modeling
- UI-flow-first modeling
- generic CRUD-first API design
- schema-first design detached from institutional semantics
- framework-led boundary design
- treating public presentation as canonical governance state

---

## 8. First file to execute after this manifest

The next file in strict order is:

`docs/domain/00-canonical-governance-contract.md`

Its job is to consolidate the first-slice institutional semantics into one normative domain contract that later authority, rule, state, provenance, architecture, data, and API files inherit.

No later file should be generated before that file exists.

---

## 9. Change control

This manifest is canonical for the first batch.

Changes must occur by explicit revision or superseding manifest entry, not by silent rewrite of downstream files.

If later constitutional or governance decisions alter quorum numbers, ratification authority, ballot secrecy, or publication timing, this manifest remains valid unless the write order itself must change.

---

## 10. Completion criteria for this batch

This manifest batch is complete only when:

1. all thirteen files exist at the declared paths
2. no file violates the authority map, vocabulary, rule pack, state machines, or provenance model
3. the domain contract, data model, and API contract are mutually consistent
4. one end-to-end governance slice can be traced from command input to published immutable record
5. the implementation-facing contracts can be used to scaffold backend and clients without semantic drift

Until then, the batch is in progress.

---

## 11. Execution note

Per the locked one-file-at-a-time protocol, this manifest is the first executed repo artifact in the batch.

The next response should generate exactly one file only:

`docs/domain/00-canonical-governance-contract.md`