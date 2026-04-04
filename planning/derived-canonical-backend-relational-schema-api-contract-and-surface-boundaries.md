# 07 — Derived Canonical Backend, Relational Schema, API Contract, and Surface Boundaries

## Status
- **Document status:** Draft for canonical implementation baseline
- **Derived from:** minimum canonical vocabulary, first-slice rule pack, state machines, provenance/audit model, and fat v1 authority map
- **Applies to:** Ardtire fat v1 MVP first proving slice, with structure intended to generalize outward
- **Primary purpose:** turn frozen institutional semantics into an implementation-shaped backend, schema, contract, and surface decomposition

---

## 1. Governing derivation rules

1. **Institutional semantics precede technology.** Every backend module, table, endpoint, and surface boundary exists because the frozen vocabulary, rules, and state machines require it.
2. **Canonical governance state is singular.** There is exactly one write authority for governance outcomes and official governance records: the canonical governance core.
3. **Surface boundaries follow authority, not convenience.** Public, member, deliberation, CMS, and search surfaces may collect, display, or mirror data, but they do not become authoritative for governance state.
4. **Every consequential transition is provenance-bearing.** The backend, schema, and API must make it impossible to perform consequential transitions without rule, actor, time, and basis fields.
5. **Finalized governance records are immutable.** Correction occurs only through explicit successor records and supersession links.

---

## 2. Canonical backend

## 2.1 Canonical backend identity

The canonical backend for fat v1 is a **Governance Core** service that owns:
- governance write authority
- governance state transitions
- eligibility evaluation
- ballot control and tally computation
- certification and ratification control
- publication event creation
- supersession linkage
- governance audit and provenance storage

This backend is the only backend allowed to mutate canonical governance state.

## 2.2 Technology-shaped instantiation for Ardtire

Aligned to current Ardtire decisions, the derived backend shape is:
- **Primary canonical service:** `apps/gov-api`
- **Runtime:** TypeScript service layer
- **HTTP framework:** Hono
- **Persistence:** PostgreSQL
- **DB access layer:** Drizzle
- **Auth integration:** external identity via Keycloak, with local authority/standing enforcement in Governance Core
- **Derived projections/search:** separate read-model/indexing path; never canonical

This is not because those tools are fashionable; it is because the semantics require a stable contract-bearing service, relational integrity, and explicit workflow control.

## 2.3 Backend bounded modules

The Governance Core should be decomposed internally into bounded modules that mirror the institutional contexts.

### A. identity_linkage
Responsibilities:
- map authenticated external identity to local member/person records
- store subject linkage and local actor resolution
- consume identity claims without treating them as governance legitimacy

Owns:
- local principal linkage
- session claim snapshots relevant to audit

Does not own:
- credentials
- password/session authority
- governance eligibility

### B. membership_standing
Responsibilities:
- member registry record lifecycle
- membership standing transitions
- governance role assignments
- standing qualification evaluation inputs

Owns:
- member registry
- standing state machine
- governance role assignments

### C. rule_registry
Responsibilities:
- adopted rule pack/version registry
- proposal-type to rule-version binding
- machine-readable rule references used by decisions

Owns:
- active rule version metadata
- rule basis references used in transitions

### D. governance_matters
Responsibilities:
- proposal draft intake to submitted state
- review workflow
- proposal lifecycle transitions
- supporting-document linkage metadata

Owns:
- proposal aggregate
- proposal state machine
- proposal supporting-document metadata

### E. deliberation_linkage
Responsibilities:
- hold authoritative references from proposals to deliberation artifacts
- store bounded references to non-canonical deliberation threads

Owns:
- linkage records only

Does not own:
- deliberation content authority

### F. balloting
Responsibilities:
- ballot preparation and opening
- electorate snapshot freezing
- vote acceptance/rejection
- ballot closure
- tally computation

Owns:
- ballot aggregate
- eligibility snapshot
- vote records
- tally records

### G. legitimacy_controls
Responsibilities:
- certification workflow
- ratification workflow
- determination of effective outcome

Owns:
- certification records
- ratification records
- rule and decision basis snapshots tied to legitimacy events

### H. publication_records
Responsibilities:
- publication event creation
- gazette entry canonical source record
- publication-ready rendering metadata
- archive and publication history linkage

Owns:
- publication records
- gazette entry source record

### I. supersession
Responsibilities:
- successor/predecessor linkage
- effective replacement control
- non-destructive correction chain

Owns:
- supersession records
- operative/non-operative record designation

### J. governance_audit
Responsibilities:
- immutable transition events
- denied-attempt events for consequential actions
- payload hashing and hash-chain support

Owns:
- `transition_event`
- governance audit integrity metadata

### K. read_models
Responsibilities:
- project canonical state into member, admin, gazette, and search read shapes
- feed non-canonical surfaces

Owns:
- projections only

Does not own:
- source-of-truth state

## 2.4 Canonical write path

All consequential governance commands must follow this path:

1. request enters via member portal, admin console, or other bounded surface
2. surface authenticates through identity provider
3. Governance Core resolves local actor and member context
4. Governance Core validates authority map, standing, rule basis, and state-machine legality
5. Governance Core performs transition inside a database transaction
6. Governance Core writes canonical aggregate changes and immutable `transition_event`
7. Governance Core emits or persists projection/update instructions for read models
8. non-canonical surfaces refresh from canonical projections

No surface is allowed to skip steps 3–6.

## 2.5 Canonical read path

Read behavior should split into two categories:

### Authoritative operational reads
Used by:
- admin console
- ops/audit console
- internal rule-sensitive workflows

Source:
- Governance Core tables and trusted read models derived directly from them

### Public/member presentation reads
Used by:
- member portal
- chamber / participation surface linkage
- gazette surface
- public site
- CMS mirrors
- search index

Source:
- derived read models and publication projections

## 2.6 Backend non-negotiables

1. The canonical backend may not delegate final legitimacy decisions to the UI.
2. The canonical backend may not rely on search indexes or CMS entries for canonical state.
3. The canonical backend may not permit in-place mutation of finalized governance records.
4. The canonical backend must record denied consequential attempts when policy requires auditability.
5. The canonical backend must distinguish certification, ratification, and publication as separate commands and records.

---

## 3. Relational schema

## 3.1 Schema design principles

1. **One aggregate, one primary canonical table.** Proposal, ballot, certification, ratification, publication, and supersession each have their own primary relation.
2. **Transitions are append-only in audit/history tables.** Current state may be stored on aggregate tables, but the event history is immutable.
3. **Rule basis is stored, not inferred later.** Every consequential decision references frozen rule metadata and basis refs.
4. **Eligibility is snapshot-based where legitimacy depends on time.** Ballot legitimacy must not depend on a later reconstruction of standing.
5. **Supersession is relationally explicit.** Predecessor/successor linkage is first-class.

## 3.2 Core enums

### membership_state
- `pending`
- `active`
- `suspended`
- `inactive`

⚠ Split of `inactive` into finer terminal states remains open if later constitutional detail requires it.

### proposal_state
- `draft`
- `submitted`
- `in_review`
- `ready_for_ballot`
- `on_ballot`
- `closed`
- `certified`
- `ratified`
- `published`
- `superseded`

### ballot_state
- `prepared`
- `open`
- `closed`
- `tallied`
- `certified`

### certification_state
- `pending`
- `certified`
- `rejected`

### publication_state
- `pending`
- `published`
- `superseded`

### proposal_type
- `ordinary_resolution`
- `ratified_resolution`

### computed_outcome
- `passed`
- `failed`
- `invalid_due_to_quorum`
- `voided` ⚠ optional pending final rule freeze

### transition_authorization_decision
- `allowed`
- `denied`

## 3.3 Canonical table set

### 1. `person`
Purpose:
- local person subject record independent of auth system

Minimum columns:
- `id`
- `display_name`
- `created_at`
- `updated_at`

### 2. `external_identity_link`
Purpose:
- link identity-provider subject to local person/member context

Minimum columns:
- `id`
- `person_id` FK
- `provider`
- `provider_subject`
- `linked_at`
- `is_active`

Constraints:
- unique `(provider, provider_subject)`

### 3. `member`
Purpose:
- governance-relevant member registry record

Minimum columns:
- `id`
- `person_id` FK
- `member_number` or external identifier
- `membership_state`
- `effective_from`
- `effective_to` nullable
- `current_standing_qualified`
- `created_at`
- `updated_at`

Constraints:
- unique `person_id`

### 4. `member_role_assignment`
Purpose:
- local governance role state

Minimum columns:
- `id`
- `member_id` FK
- `role_code`
- `assigned_at`
- `revoked_at` nullable
- `assigned_by_transition_event_id` FK

### 5. `rule_pack`
Purpose:
- logical rule pack identity

Minimum columns:
- `id`
- `code`
- `name`
- `created_at`

### 6. `rule_version`
Purpose:
- frozen rule version used by proposals, ballots, and decisions

Minimum columns:
- `id`
- `rule_pack_id` FK
- `version_code`
- `is_active`
- `effective_at`
- `superseded_at` nullable
- `source_document_ref`
- `machine_readable_payload` JSONB
- `created_at`

Constraints:
- unique `(rule_pack_id, version_code)`

### 7. `proposal`
Purpose:
- canonical governance matter aggregate

Minimum columns:
- `id`
- `proposal_code`
- `proposal_type`
- `proposal_state`
- `title`
- `content_hash`
- `submitted_by_member_id` FK nullable
- `rule_version_id` FK
- `current_ballot_id` FK nullable
- `current_certification_id` FK nullable
- `current_ratification_id` FK nullable
- `current_publication_id` FK nullable
- `record_chain_id`
- `created_at`
- `updated_at`
- `finalized_at` nullable

Constraints:
- unique `proposal_code`

### 8. `proposal_sponsor`
Purpose:
- normalized sponsor membership linkage

Minimum columns:
- `proposal_id` FK
- `member_id` FK
- `is_primary`
- `added_at`

Primary key:
- `(proposal_id, member_id)`

### 9. `proposal_supporting_document`
Purpose:
- metadata and linkage for proposal attachments

Minimum columns:
- `id`
- `proposal_id` FK
- `storage_object_ref`
- `content_hash`
- `classification`
- `uploaded_by_member_id` FK nullable
- `created_at`

### 10. `deliberation_reference`
Purpose:
- link proposal to chamber thread/discussion artifacts without making them canonical for outcome state

Minimum columns:
- `id`
- `proposal_id` FK
- `external_surface`
- `external_thread_ref`
- `linked_at`

### 11. `proposal_review_decision`
Purpose:
- controlled review outcomes before ballot readiness

Minimum columns:
- `id`
- `proposal_id` FK
- `decision_code`
- `decision_rationale`
- `decided_by_member_id` FK nullable
- `transition_event_id` FK
- `created_at`

### 12. `electorate_snapshot`
Purpose:
- freeze eligible electorate for a ballot

Minimum columns:
- `id`
- `proposal_id` FK
- `ballot_id` FK nullable initially
- `rule_version_id` FK
- `snapshot_hash`
- `eligible_count`
- `generated_at`
- `generated_by_transition_event_id` FK

### 13. `electorate_snapshot_member`
Purpose:
- frozen membership eligibility list

Minimum columns:
- `electorate_snapshot_id` FK
- `member_id` FK
- `eligibility_basis_snapshot` JSONB

Primary key:
- `(electorate_snapshot_id, member_id)`

### 14. `ballot`
Purpose:
- ballot aggregate

Minimum columns:
- `id`
- `proposal_id` FK unique
- `ballot_state`
- `rule_version_id` FK
- `electorate_snapshot_id` FK
- `opens_at`
- `closes_at`
- `opened_at` nullable
- `closed_at` nullable
- `tallied_at` nullable
- `certified_at` nullable
- `record_chain_id`
- `created_at`
- `updated_at`

Constraint:
- first slice uses one ballot per proposal

### 15. `vote`
Purpose:
- authoritative accepted vote record

Minimum columns:
- `id`
- `ballot_id` FK
- `member_id` FK
- `vote_value`
- `cast_at`
- `receipt_code`
- `accepted_transition_event_id` FK
- `superseded_by_vote_id` nullable ⚠ only if later revote semantics are introduced

Constraints:
- unique `(ballot_id, member_id)` for first slice

### 16. `ballot_tally`
Purpose:
- computed tally and decision basis snapshot

Minimum columns:
- `id`
- `ballot_id` FK unique
- `electorate_snapshot_id` FK
- `quorum_required_count`
- `quorum_actual_count`
- `quorum_satisfied`
- `threshold_type`
- `threshold_required_value`
- `threshold_actual_value`
- `decisive_vote_counts` JSONB
- `abstention_count`
- `computed_outcome`
- `computation_method_id`
- `computation_hash`
- `created_at`
- `created_by_transition_event_id` FK

### 17. `certification`
Purpose:
- formal legitimacy control after tally

Minimum columns:
- `id`
- `proposal_id` FK
- `ballot_id` FK
- `certification_state`
- `decision_basis_snapshot` JSONB
- `eligibility_basis_snapshot` JSONB
- `certified_by_member_id` FK nullable
- `certified_at` nullable
- `rejected_at` nullable
- `transition_event_id` FK
- `record_chain_id`
- `created_at`

Constraints:
- unique active certification per proposal

### 18. `ratification`
Purpose:
- distinct post-certification approval record when required

Minimum columns:
- `id`
- `proposal_id` FK
- `certification_id` FK
- `ratified_by_member_id` FK nullable
- `ratification_authority_basis`
- `ratified_at`
- `transition_event_id` FK
- `record_chain_id`
- `created_at`

⚠ Exact ratifying actor/body shape may need later normalization if the Society adopts multiple ratifying bodies.

### 19. `publication`
Purpose:
- canonical publication event/source record

Minimum columns:
- `id`
- `proposal_id` FK
- `publication_state`
- `publication_channel`
- `publication_visibility`
- `published_record_hash`
- `publication_render_hash`
- `published_at`
- `published_by_member_id` FK nullable
- `transition_event_id` FK
- `record_chain_id`
- `created_at`

### 20. `gazette_entry`
Purpose:
- official rendered publication record for public promulgation

Minimum columns:
- `id`
- `publication_id` FK unique
- `entry_code`
- `title`
- `rendered_content_ref`
- `operative_from`
- `superseded_at` nullable
- `created_at`

### 21. `supersession_record`
Purpose:
- explicit predecessor/successor correction path

Minimum columns:
- `id`
- `record_chain_id`
- `predecessor_artifact_type`
- `predecessor_artifact_id`
- `successor_artifact_type`
- `successor_artifact_id`
- `supersession_reason_code`
- `supersession_rationale`
- `effective_at`
- `transition_event_id` FK
- `created_at`

Constraints:
- predecessor cannot equal successor

### 22. `transition_event`
Purpose:
- immutable audit and provenance event for every consequential transition

Minimum columns:
- all required fields from the canonical provenance model, including:
  - `id`
  - `event_code`
  - `event_family`
  - `primary_subject_type`
  - `primary_subject_id`
  - `from_state`
  - `to_state`
  - `transition_kind`
  - `occurred_at`
  - `recorded_at`
  - `effective_at`
  - `actor_type`
  - `actor_id`
  - `actor_member_id` nullable
  - `actor_role_set` JSONB
  - `actor_surface`
  - `authority_surface`
  - `authority_basis`
  - `authorization_decision`
  - `authorization_policy_id`
  - `authorization_policy_version`
  - `step_up_required`
  - `step_up_satisfied` nullable
  - `rule_pack_id`
  - `rule_version`
  - `rule_basis_refs` JSONB
  - `exception_invoked`
  - `exception_basis_refs` JSONB nullable
  - `eligibility_basis_snapshot` JSONB nullable
  - `decision_basis_snapshot` JSONB nullable
  - `record_chain_id`
  - `publication_event_id` nullable
  - `payload_hash`
  - `previous_event_hash` nullable
  - `signature_status` nullable
  - `redaction_status`
  - `storage_partition`
  - `transition_rationale` nullable
  - `metadata` JSONB

Constraints:
- append-only
- no update after insert except tightly controlled non-semantic storage annotations if unavoidable

### 23. `read_model_job`
Purpose:
- projection tracking only

Minimum columns:
- `id`
- `source_transition_event_id` FK
- `projection_name`
- `status`
- `attempt_count`
- `last_attempt_at`
- `completed_at` nullable

### 24. `denied_action_event`
Purpose:
- store denied consequential attempts when not folded directly into `transition_event`

Preferred simplification:
- treat denied attempts as `transition_event` with `authorization_decision = denied`
- create separate table only if operational volume or retention patterns require it

## 3.4 Referential highlights

1. `proposal.record_chain_id`, `ballot.record_chain_id`, `certification.record_chain_id`, `ratification.record_chain_id`, and `publication.record_chain_id` must agree for a single governance matter chain.
2. `ballot.proposal_id` is unique in the first slice.
3. `vote(ballot_id, member_id)` is unique in the first slice.
4. `publication` cannot exist without:
   - a certified proposal for `ordinary_resolution`, or
   - a ratified proposal for `ratified_resolution`
5. `supersession_record` may target finalized records only.
6. `proposal.finalized_at` may only be set at or after publication, depending on whether the record being finalized is the proposal aggregate or its publication record. ⚠ exact finalization timestamp semantics should be frozen in implementation notes.

## 3.5 Critical database constraints and triggers

### Required constraints
- CHECK constraints on enum/state columns
- FK constraints across all canonical aggregates
- UNIQUE constraints listed above
- NOT NULL on required provenance fields

### Required triggers or transactional guards
1. Reject direct update/delete of finalized `publication`, `gazette_entry`, and any immutable audit rows.
2. Reject `proposal_state = published` unless a valid publication record exists.
3. Reject `proposal_state = ratified` for proposal types that do not require ratification.
4. Reject ballot open if no electorate snapshot exists.
5. Reject vote insert if ballot not open, member not in electorate snapshot, or duplicate vote exists.
6. Reject certification if tally record does not exist.
7. Reject publication if certification or ratification prerequisites fail.
8. Reject supersession if predecessor record is not finalized.

---

## 4. API contract

## 4.1 Contract style

The canonical API contract should be command- and evidence-oriented rather than pretending every governance action is a simple CRUD update.

That means:
- reads may look resource-oriented
- consequential writes should often use explicit action endpoints
- every write response should return both aggregate state and transition-event identity

## 4.2 API surfaces

### Canonical internal/public contract source
- OpenAPI 3.1 document owned by `packages/contracts` and implemented by `apps/gov-api`

### Client consumers
- member portal
- admin console
- gazette/public rendering pipeline
- chamber linkage adapter
- ops/audit console
- generated SDKs/internal typed clients

## 4.3 Contract principles

1. **No endpoint bypasses workflow semantics.** There is no generic patch endpoint for consequential transitions.
2. **Every consequential mutation yields a transition event.** Responses should include transition-event metadata.
3. **Canonical reads expose both current state and provenance hooks.** Aggregates should expose current pointers to relevant records.
4. **Problem Details** should be used for errors, including rule failures and invalid transitions.
5. **Idempotency keys** should be supported for consequential commands that could be retried.

## 4.4 Core endpoint groups

## A. identity linkage and actor resolution

### `GET /v1/me`
Purpose:
- resolve current principal, linked member, effective roles, standing summary

### `GET /v1/me/permissions`
Purpose:
- expose evaluated permissions and standing-qualified capabilities for current actor

## B. members and standing

### `GET /v1/members/{memberId}`
### `GET /v1/members/{memberId}/standing`
### `GET /v1/members/{memberId}/roles`

### `POST /v1/members/{memberId}/activate`
### `POST /v1/members/{memberId}/suspend`
### `POST /v1/members/{memberId}/restore`
### `POST /v1/members/{memberId}/inactivate`

Command request shape should include:
- rationale
- idempotency key
- step-up proof where required

Command response shape should include:
- updated member standing snapshot
- generated transition event summary

## C. rules

### `GET /v1/rule-packs`
### `GET /v1/rule-versions/{ruleVersionId}`
### `GET /v1/proposal-types`

These endpoints are mostly read-only in first slice unless rule adoption itself is in scope.

## D. proposals

### `POST /v1/proposals`
Purpose:
- submit a proposal from draft intake into canonical processing

Request minimum:
- `proposalType`
- `title`
- `contentHash`
- `sponsorMemberIds`
- supporting-document references

Response minimum:
- proposal aggregate summary
- proposal current state
- applied rule version
- transition event summary

### `GET /v1/proposals/{proposalId}`
### `GET /v1/proposals/{proposalId}/history`
### `GET /v1/proposals/{proposalId}/documents`
### `GET /v1/proposals/{proposalId}/deliberation-reference`

### `POST /v1/proposals/{proposalId}/start-review`
### `POST /v1/proposals/{proposalId}/approve-for-ballot`
### `POST /v1/proposals/{proposalId}/return-to-draft`

## E. ballots

### `POST /v1/proposals/{proposalId}/prepare-ballot`
Purpose:
- create ballot aggregate and electorate snapshot

### `POST /v1/ballots/{ballotId}/open`
### `POST /v1/ballots/{ballotId}/close`
### `POST /v1/ballots/{ballotId}/tally`
### `GET /v1/ballots/{ballotId}`
### `GET /v1/ballots/{ballotId}/electorate-snapshot`
### `GET /v1/ballots/{ballotId}/tally`

## F. voting

### `POST /v1/ballots/{ballotId}/votes`
Purpose:
- cast authoritative vote through Governance Core

Request minimum:
- vote value
- idempotency key
- step-up proof if required

Response minimum:
- vote receipt summary
- ballot state summary
- transition event summary

### `GET /v1/ballots/{ballotId}/my-vote-receipt`

⚠ Whether first slice permits vote replacement or withdrawal should remain out of scope unless the rule pack expands.

## G. certification and ratification

### `POST /v1/proposals/{proposalId}/certify`
### `GET /v1/proposals/{proposalId}/certification`

### `POST /v1/proposals/{proposalId}/ratify`
### `GET /v1/proposals/{proposalId}/ratification`

Commands must require:
- rationale
- authority proof / role context
- step-up proof where required

## H. publication and gazette

### `POST /v1/proposals/{proposalId}/publish`
### `GET /v1/proposals/{proposalId}/publication`
### `GET /v1/gazette/{entryCode}`
### `GET /v1/gazette`

Publish response minimum:
- publication record summary
- gazette entry summary
- transition event summary

## I. supersession

### `POST /v1/publications/{publicationId}/supersede`
### `GET /v1/publications/{publicationId}/supersession-chain`

Request minimum:
- successor artifact details
- supersession reason code
- rationale
- idempotency key

## J. audit and provenance

### `GET /v1/proposals/{proposalId}/record-chain`
### `GET /v1/transition-events/{eventId}`
### `GET /v1/audit/transition-events`

Access to audit endpoints must be role- and scope-controlled.

## 4.5 Response envelope for consequential commands

Recommended minimum response shape:

```json
{
  "data": {
    "aggregate": {"id": "...", "state": "..."},
    "related": {},
    "links": {}
  },
  "transitionEvent": {
    "id": "...",
    "eventCode": "...",
    "occurredAt": "...",
    "authorizationDecision": "allowed",
    "ruleVersion": "FS-RULEPACK-001"
  }
}
```

## 4.6 Error model

Use Problem Details with structured fields such as:
- `type`
- `title`
- `status`
- `detail`
- `instance`
- `ruleBasisRefs`
- `currentState`
- `requiredState`
- `transitionCode`
- `traceId`

Common error categories:
- invalid state transition
- standing not qualified
- not in electorate snapshot
- step-up required or not satisfied
- rule prerequisite missing
- authority surface violation
- finalized record immutable

---

## 5. Surface boundaries

## 5.1 Surface inventory mapped to current Ardtire posture

### ID — Identity Provider
Likely implementation:
- Keycloak

Authority:
- credentials
- sessions
- auth events
- base identity claims

Not authoritative for:
- membership standing
- governance roles as institutional truth
- proposal/ballot/outcome legitimacy

Integration rule:
- Governance Core consumes claims and resolves local actor context

### MP — Member Portal
Likely implementation:
- `apps/web` member-facing area

Responsibilities:
- proposal intake
- vote casting UI
- member read views
- personal receipts/status views

Forbidden:
- direct database writes to canonical governance tables
- interpreting itself as authority for successful submission or vote acceptance

### CH — Chamber / Participation Surface
Likely implementation:
- Decidim or bounded chamber subsystem

Responsibilities:
- deliberation threads
- discussion and participatory artifacts
- optional visible progress around proposals

Forbidden:
- changing proposal outcome state by discussion alone
- becoming source of truth for official results

### AD — Admin Console
Likely implementation:
- internal admin UI

Responsibilities:
- review decisions
- ballot control actions
- certification
- ratification
- publication initiation
- operational case handling within rule limits

Forbidden:
- bypassing Governance Core transactions or policy checks
- direct in-place edits of finalized records

### DW — Drafting & Archive Workspace
Likely implementation:
- drafting/document workspace

Responsibilities:
- non-canonical draft authoring
- working text preparation
- archive reading and drafting support

Forbidden:
- treating drafts as adopted rule versions or official outcomes without Governance Core adoption/publication

### GZ — Gazette Surface
Likely implementation:
- official public rendering app or bounded section

Responsibilities:
- render published governance records
- expose operative and superseded entries clearly

Forbidden:
- originating publication authority independently

### PS — Public Site
Likely implementation:
- public website

Responsibilities:
- mirror gazette/public records
- explain governance actions
- present non-sensitive public information

Forbidden:
- acting as canonical governance record store

### CMS — Content Management Surface
Likely implementation:
- Payload CMS

Responsibilities:
- editorial pages
- explanatory content
- informational notices not equal to governance acts

Forbidden:
- canonical governance record authority

### SR — Search & Read Models
Likely implementation:
- Meilisearch and/or relational projections

Responsibilities:
- full-text search
- read optimization
- projections for public/member/admin surfaces

Forbidden:
- authoritative conflict resolution

### OA — Ops / Audit Console
Likely implementation:
- operator/internal monitoring surface

Responsibilities:
- audit inspection
- job/projection monitoring
- operational diagnostics

Forbidden:
- canonical mutation authority except via the same Governance Core command endpoints as AD if operator actions are allowed at all

## 5.2 Cross-surface boundary rules

1. **Only Governance Core mutates canonical governance tables.**
2. **Only Identity Provider authenticates credentials.**
3. **Only Chamber is canonical for deliberation content.**
4. **Only CMS is canonical for editorial content.**
5. **Only Governance Core publication events make governance records official.**
6. **Search and projections are rebuildable and disposable.**
7. **Public and member views are mirrors, not authorities.**

## 5.3 Surface-to-backend integration pattern

### Member Portal and Admin Console
- call Governance Core API directly for consequential commands
- read from Governance Core or trusted read models depending on use case

### Chamber
- stores its own discussion content
- links to proposal IDs from Governance Core
- consumes proposal/publication read models

### Gazette and Public Site
- consume published read models from Governance Core
- never compute officiality themselves

### CMS
- stores editorial content separately
- may embed or mirror published governance records by reference

### Search/Read Models
- subscribe to transition events or projection jobs
- rebuild from canonical sources as needed

---

## 6. First proving slice mapped to backend, schema, contract, and surfaces

1. Member authenticates via **ID**.
2. **MP** collects proposal submission and sends `POST /v1/proposals` to **Governance Core**.
3. Governance Core validates standing via `member`, `member_role_assignment`, and `rule_version`, then inserts `proposal` and `transition_event`.
4. **AD** runs review commands against proposal lifecycle endpoints.
5. Governance Core prepares and opens `ballot` with frozen `electorate_snapshot`.
6. Eligible members cast votes through **MP** or bounded voting UI; Governance Core alone inserts `vote` rows.
7. Governance Core closes and tallies the ballot, creating `ballot_tally` and corresponding audit events.
8. **AD** certifies; if proposal type requires, authorized ratifier ratifies through Governance Core.
9. **AD** publishes; Governance Core inserts `publication`, `gazette_entry`, and `transition_event`.
10. **GZ**, **PS**, **CMS**, and **SR** mirror the published record.
11. Any correction after publication creates `supersession_record`; no finalized row is edited in place.

---

## 7. Concrete package/file implications

Derived minimum implementation shape:
- `apps/gov-api` — canonical Governance Core service
- `packages/contracts` — OpenAPI source of truth
- `packages/db` — Drizzle schema and query layer for canonical tables
- `packages/auth` — local auth integration utilities and actor resolution
- `apps/web` — member portal and public/member reads
- `apps/admin` or bounded admin area — review/certification/ratification/publication operations
- chamber surface integration adapter — proposal/deliberation linkage only
- CMS integration adapter — editorial mirror only
- read-model/indexing worker — projection and search updates only

This package split is justified by authority boundaries, not by stylistic preference.

---

## 8. Items intentionally deferred or still requiring freeze

1. ⚠ Exact constitutional quorum numbers, ratifying authority identity, and publication SLA remain rule-freeze items.
2. ⚠ Whether first slice needs more than one active ballot per proposal is deferred; current design assumes one ballot per proposal.
3. ⚠ Whether `inactive` splits into `resigned`, `expired`, and `removed` is deferred.
4. ⚠ Whether first slice requires cryptographic signatures in addition to event hash chaining is deferred.
5. ⚠ Whether vote secrecy/anonymity requires additional ballot-box separation tables is deferred here because the current semantics focused on authority and legitimacy, not secrecy design details.

---

## 9. Final derivation claim

The canonical backend is a Governance Core because the semantics require one authoritative place for legitimacy-bearing transitions. The relational schema is append-heavy and provenance-rich because the semantics require explicit state machines, rule versioning, immutable records, and supersession. The API contract uses explicit command endpoints and the surface boundaries stay strict because certification, ratification, publication, and officiality cannot be safely represented as generic CRUD across loosely bounded apps.