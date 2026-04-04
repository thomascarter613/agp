# 06 — Provenance and Audit Fields for Consequential Transitions

## Status
- **Document status:** Draft for freeze
- **Applies to:** first end-to-end governance slice
- **Depends on:**
  - minimum canonical vocabulary freeze
  - fat v1 authority map
  - first-slice rule pack
  - canonical state machines

## 1. Purpose

This document defines the minimum provenance and audit fields that must be captured on **every consequential transition** in the first governance slice.

A consequential transition is any transition that does one or more of the following:
- changes a canonical state
- changes governance-relevant eligibility or standing
- creates or changes an official act
- changes the validity basis of a proposal, ballot, certification, ratification, publication, or supersession
- creates or links a canonical record in the official record chain

These fields are normative for the first slice. Implementations may store more, but they may not store less for any consequential transition.

---

## 2. Design rules

1. **Every consequential transition emits one immutable transition event.**
2. **Every transition event must be sufficient to answer:** who acted, under what authority, to what object, when, from what prior state, to what new state, under what rule basis, and why the transition was valid.
3. **Every transition event must be independently intelligible.** A reviewer should not need to reconstruct core legitimacy facts from logs outside the event.
4. **Canonical state transition and audit emission are atomic.** If one fails, both fail.
5. **No consequential transition may occur without a known rule version.**
6. **Human-readable rationale does not replace structured provenance.** Both are required where listed.
7. **Computed decision facts must be stored as facts used at the time, not recomputed later from mutable sources.**

---

## 3. Canonical event record

Every consequential transition must create one `transition_event` record with the following minimum fields.

### 3.1 Event identity fields

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `event_id` | UUID / ULID | Yes | Immutable identifier for this transition event |
| `event_type` | enum/string | Yes | Canonical transition event name, e.g. `proposal_submitted`, `ballot_closed` |
| `event_version` | integer | Yes | Version of the transition-event schema |
| `idempotency_key` | string | Yes | Deduplicates retries for the same intended transition |
| `correlation_id` | string | Yes | Links related events across one workflow or request chain |
| `causation_event_id` | UUID / ULID | No | Prior event that directly caused this one |

### 3.2 Subject and object reference fields

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `aggregate_type` | enum/string | Yes | Canonical machine or artifact class affected, e.g. `proposal`, `ballot`, `membership` |
| `aggregate_id` | UUID / ULID | Yes | Canonical identifier of the primary record whose state changed |
| `aggregate_version_before` | integer | Yes | Version of the record before transition |
| `aggregate_version_after` | integer | Yes | Version of the record after transition |
| `proposal_id` | UUID / ULID | Conditional | Required when the transition concerns a proposal or its linked artifacts |
| `ballot_id` | UUID / ULID | Conditional | Required when the transition concerns a ballot or tally |
| `member_id` | UUID / ULID | Conditional | Required when the transition concerns membership standing or member action legitimacy |
| `gazette_entry_id` | UUID / ULID | Conditional | Required on publication events and published-record link updates |
| `superseded_record_id` | UUID / ULID | Conditional | Required on supersession events |
| `superseding_record_id` | UUID / ULID | Conditional | Required on supersession events |

### 3.3 State transition fields

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `machine_name` | enum/string | Yes | State machine name, e.g. `proposal`, `ballot`, `publication` |
| `from_state` | enum/string/null | Yes | Prior canonical state; null only for creation-style transition records |
| `to_state` | enum/string | Yes | New canonical state |
| `transition_name` | enum/string | Yes | Canonical transition label |
| `is_terminal_transition` | boolean | Yes | Whether the new state is terminal absent supersession/recovery |
| `transition_rationale` | text | Conditional | Required where rule pack or machine requires rationale |

### 3.4 Temporal fields

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `occurred_at` | timestamp with timezone | Yes | Canonical event time |
| `recorded_at` | timestamp with timezone | Yes | Time event persisted |
| `effective_at` | timestamp with timezone | Yes | When the institutional effect begins |
| `request_received_at` | timestamp with timezone | Conditional | Required for user-initiated transitions |
| `ballot_opened_at` | timestamp with timezone | Conditional | Required on ballot close/tally/certify and later linked transitions |
| `ballot_closed_at` | timestamp with timezone | Conditional | Required on ballot close/tally/certify and later linked transitions |
| `publication_due_at` | timestamp with timezone | Conditional | Required where publication timing rule applies |

### 3.5 Actor and execution context fields

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `actor_type` | enum/string | Yes | `human`, `system`, `scheduled_job`, `integration` |
| `actor_id` | string | Yes | Authenticated principal that performed the action |
| `actor_member_id` | UUID / ULID | Conditional | Required when actor corresponds to a member |
| `actor_role_set` | JSON array | Yes | Roles held at time of action |
| `actor_surface` | enum/string | Yes | Surface through which action was initiated, e.g. member portal, admin console |
| `session_id` | string | Conditional | Required for user-initiated transitions |
| `authentication_assurance_level` | enum/string | Conditional | Required for sensitive transitions; captures step-up level |
| `client_ip_hash` | string | Conditional | Required for user-initiated sensitive transitions |
| `user_agent_hash` | string | Conditional | Required for user-initiated transitions |
| `request_id` | string | Conditional | Required where the transition originated from an API request |

### 3.6 Authority and authorization fields

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `authority_surface` | enum/string | Yes | Surface with formal authority for this transition under the authority map |
| `authority_basis` | enum/string | Yes | Basis of authority, e.g. proposer action, officer review authority, ratifying authority |
| `authorization_decision` | enum/string | Yes | `allowed` or `denied` for attempted consequential transitions; successful canonical transitions must record `allowed` |
| `authorization_policy_id` | string | Yes | Identifier of policy/rule used for authorization decision |
| `authorization_policy_version` | string | Yes | Version of authorization policy used |
| `step_up_required` | boolean | Yes | Whether elevated assurance was required |
| `step_up_satisfied` | boolean | Conditional | Required when `step_up_required = true` |

### 3.7 Rule and policy provenance fields

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `rule_pack_id` | string | Yes | Rule pack identifier, e.g. `FS-RULEPACK-001` |
| `rule_version` | string | Yes | Frozen rule version used for this transition |
| `rule_basis_refs` | JSON array | Yes | Specific rule IDs / provision references justifying transition |
| `exception_invoked` | boolean | Yes | Whether any rule exception path was used |
| `exception_basis_refs` | JSON array | Conditional | Required when `exception_invoked = true` |

### 3.8 Eligibility and standing provenance fields

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `eligibility_basis_snapshot` | JSON object | Conditional | Required when proposer or voter eligibility matters |
| `membership_state_at_decision` | enum/string | Conditional | Required when actor/member standing affects legitimacy |
| `standing_qualified` | boolean | Conditional | Required when eligibility matters |
| `standing_basis_refs` | JSON array | Conditional | Required when standing or eligibility was evaluated |
| `electorate_snapshot_id` | UUID / ULID | Conditional | Required for ballot-open, tally, certification, and any decision that depends on voter set |

### 3.9 Decision computation fields

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `decision_basis_snapshot` | JSON object | Conditional | Required on tally, certification, ratification, publication-trigger, and supersession where decision validity matters |
| `quorum_required_count` | integer | Conditional | Required when quorum applies |
| `quorum_actual_count` | integer | Conditional | Required when quorum applies |
| `quorum_satisfied` | boolean | Conditional | Required when quorum applies |
| `threshold_type` | enum/string | Conditional | Required when threshold applies |
| `threshold_required_value` | string/decimal | Conditional | Required when threshold applies |
| `threshold_actual_value` | string/decimal | Conditional | Required when threshold applies |
| `decisive_vote_counts` | JSON object | Conditional | Required on tally/certification |
| `abstention_count` | integer | Conditional | Required on tally/certification if abstentions are modeled |
| `computed_outcome` | enum/string | Conditional | Required on tally/certification and later linked transitions |
| `computation_method_id` | string | Conditional | Required when system computation produced the outcome |
| `computation_hash` | string | Conditional | Required when result computation should be tamper-evident |

### 3.10 Record-chain and publication fields

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `record_chain_id` | UUID / ULID | Yes | Stable identifier linking all records/events in one governance matter chain |
| `published_record_id` | UUID / ULID | Conditional | Required when a published record exists or is being linked |
| `publication_event_id` | UUID / ULID | Conditional | Required for published-state transitions and any later supersession |
| `publication_channel` | enum/string | Conditional | Required on publication |
| `publication_visibility` | enum/string | Conditional | Required on publication |
| `publication_render_hash` | string | Conditional | Required on publication if rendered output is material |

### 3.11 Integrity and tamper-evidence fields

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `payload_hash` | string | Yes | Hash of canonical event payload |
| `previous_event_hash` | string | Conditional | Required when maintaining hash-chained audit log |
| `signature_status` | enum/string | Conditional | Required if event signing is used |
| `redaction_status` | enum/string | Yes | Must indicate whether any non-canonical privacy redaction was applied to auxiliary fields |
| `storage_partition` | string | Yes | Physical/logical audit storage target |

---

## 4. Field groups required on every consequential transition

The following field groups are mandatory on **every** consequential transition, without exception:

1. event identity fields
2. subject and object reference fields for the primary aggregate
3. state transition fields
4. temporal fields: `occurred_at`, `recorded_at`, `effective_at`
5. actor and execution context fields: at minimum `actor_type`, `actor_id`, `actor_role_set`, `actor_surface`
6. authority and authorization fields
7. rule and policy provenance fields
8. `record_chain_id`
9. integrity fields: `payload_hash`, `redaction_status`, `storage_partition`

If a transition affects eligibility, decision validity, publication, or supersession, the corresponding conditional groups also become mandatory.

---

## 5. Additional required fields by transition family

## 5.1 Membership transitions

Applies to:
- `membership_activated`
- `membership_suspended`
- `membership_restored`
- `membership_inactivated`
- `membership_reactivated`
- `membership_closed_without_activation`

Additional required fields:
- `member_id`
- `membership_state_at_decision`
- `standing_qualified`
- `standing_basis_refs`
- `authority_basis`
- `transition_rationale` for suspension, restoration, inactivation, closure
- `actor_member_id` if the actor is also the subject member

Purpose:
- prove why the member’s governance-relevant standing changed
- prove who had authority to make that standing change

## 5.2 Proposal submission and review transitions

Applies to:
- `proposal_submitted`
- `proposal_review_started`
- `proposal_approved_for_ballot`
- `proposal_returned_to_draft`

Additional required fields:
- `proposal_id`
- `proposal_type`
- `rule_pack_id`
- `rule_version`
- `rule_basis_refs`
- `eligibility_basis_snapshot` for submission
- `standing_qualified` for submission
- `transition_rationale` for review return and any exception path
- `authority_basis`

Add this derived payload block:

```json
{
  "proposal_snapshot": {
    "title": "...",
    "proposal_type": "ordinary_resolution | ratified_resolution",
    "sponsor_member_ids": ["..."],
    "content_hash": "..."
  }
}
```

Purpose:
- prove the submitted matter, the sponsor basis, and the exact rule frame under which it entered workflow

## 5.3 Ballot opening transitions

Applies to:
- `ballot_opened`

Additional required fields:
- `proposal_id`
- `ballot_id`
- `electorate_snapshot_id`
- `eligibility_basis_snapshot`
- `ballot_opened_at`
- `authority_basis`
- `publication_due_at` if publication SLA starts from ballot outcome timing rules

Add this derived payload block:

```json
{
  "ballot_configuration_snapshot": {
    "open_at": "...",
    "close_at": "...",
    "quorum_rule": "...",
    "threshold_rule": "...",
    "electorate_count": 0
  }
}
```

Purpose:
- freeze the eligible electorate and ballot rules at the moment voting begins

## 5.4 Ballot closing transitions

Applies to:
- `ballot_closed`

Additional required fields:
- `proposal_id`
- `ballot_id`
- `ballot_opened_at`
- `ballot_closed_at`
- `electorate_snapshot_id`
- `authority_basis`

Purpose:
- prove the vote window was closed lawfully and on a known electorate basis

## 5.5 Tally transitions

Applies to:
- `ballot_tallied` or equivalent tally-complete event

Additional required fields:
- `proposal_id`
- `ballot_id`
- `electorate_snapshot_id`
- `decision_basis_snapshot`
- `quorum_required_count`
- `quorum_actual_count`
- `quorum_satisfied`
- `threshold_type`
- `threshold_required_value`
- `threshold_actual_value`
- `decisive_vote_counts`
- `abstention_count` if used
- `computed_outcome`
- `computation_method_id`
- `computation_hash`

Purpose:
- preserve the exact computational basis of the provisional outcome used for certification

## 5.6 Certification transitions

Applies to:
- `ballot_result_certified`
- `proposal_result_certified`

Additional required fields:
- `proposal_id`
- `ballot_id`
- `decision_basis_snapshot`
- `eligibility_basis_snapshot`
- `quorum_required_count`
- `quorum_actual_count`
- `quorum_satisfied`
- `threshold_type`
- `threshold_required_value`
- `threshold_actual_value`
- `decisive_vote_counts`
- `computed_outcome`
- `authority_basis`
- `transition_rationale`
- `certification_statement` (text)

Add this derived payload block:

```json
{
  "certification_snapshot": {
    "certifier_actor_id": "...",
    "certified_at": "...",
    "rule_version": "...",
    "outcome": "passed | failed | invalid_due_to_quorum | voided"
  }
}
```

Purpose:
- make certification independently reviewable without recalculating the ballot from scratch

## 5.7 Ratification transitions

Applies to:
- `proposal_ratified`

Additional required fields:
- `proposal_id`
- `ballot_id`
- `computed_outcome`
- `authority_basis`
- `rule_basis_refs`
- `transition_rationale`
- `ratifying_body_id` or `ratifying_office_id`
- `ratification_decision_record` (JSON/text)

Purpose:
- prove that the additional legally required post-certification approval actually occurred and by whom

## 5.8 Publication transitions

Applies to:
- `proposal_published_without_ratification`
- `proposal_published_after_ratification`
- publication machine `published`

Additional required fields:
- `proposal_id`
- `published_record_id`
- `gazette_entry_id`
- `publication_event_id`
- `publication_channel`
- `publication_visibility`
- `publication_render_hash`
- `authority_basis`
- `computed_outcome`
- `rule_basis_refs`
- `publication_due_at`
- `occurred_at` as publication timestamp

Add this derived payload block:

```json
{
  "publication_snapshot": {
    "published_title": "...",
    "published_at": "...",
    "effective_outcome": "...",
    "source_proposal_id": "...",
    "source_ballot_id": "..."
  }
}
```

Purpose:
- prove exactly what was promulgated, when, through which channel, and from which certified/ratified source

## 5.9 Supersession transitions

Applies to:
- `proposal_superseded`
- publication/record supersession events

Additional required fields:
- `superseded_record_id`
- `superseding_record_id`
- `publication_event_id` of the superseded published record
- `authority_basis`
- `transition_rationale`
- `rule_basis_refs`
- `supersession_basis` (text/JSON)

Add this derived payload block:

```json
{
  "supersession_snapshot": {
    "superseded_record_id": "...",
    "superseding_record_id": "...",
    "supersession_reason": "correction | amendment | replacement | other_frozen_value",
    "link_integrity_verified": true
  }
}
```

Purpose:
- preserve historical intelligibility and prevent silent mutation of published records

---

## 6. Attempted but denied consequential transitions

Denied attempts that target canonical transitions should also emit audit records, but they are **not** canonical state transitions.

For denied attempts, capture at minimum:
- all event identity fields
- attempted `machine_name`, `from_state`, intended `to_state`, `transition_name`
- actor and execution context fields
- `authorization_decision = denied`
- `authorization_policy_id`
- `authorization_policy_version`
- `rule_pack_id`
- `rule_version`
- denial rationale / reason code
- integrity fields

Rule:
- denied attempts must never mutate canonical state
- denied attempts must remain discoverable during later legitimacy review and incident analysis

---

## 7. Minimal canonical enums and reason codes

### 7.1 `actor_type`
- `human`
- `system`
- `scheduled_job`
- `integration`

### 7.2 `authorization_decision`
- `allowed`
- `denied`

### 7.3 `publication_channel`
- `gazette`
- `member_portal_notice`
- `public_site_notice`

### 7.4 `redaction_status`
- `none`
- `auxiliary_fields_redacted`

### 7.5 `supersession_reason`
- `correction`
- `amendment`
- `replacement`
- `other`

⚠ `supersession_reason` should be narrowed further once the first-slice constitutional/business rules are frozen.

---

## 8. Query obligations

The data model and audit APIs must support these queries directly:

1. show every consequential transition in one proposal’s `record_chain_id`
2. show who authorized and executed each transition
3. show the exact rule version and rule references used for each transition
4. show the electorate basis and tally basis used for a certified result
5. show whether ratification was required and, if so, how it was satisfied
6. show what publication event made the result official
7. show whether a published record was later superseded and by what
8. show denied attempts against the same aggregate during the same time window

If the modeled fields do not support those queries without forensic reconstruction from raw logs, the model is insufficient.

---

## 9. Implementation constraints derived from this model

1. The canonical database should store structured provenance fields, not just free-text notes.
2. Event payload hashes should be computed over a canonical serialization format.
3. Certification must persist a decision snapshot rather than rely on later recomputation from mutable vote records alone.
4. Publication must persist a render/content hash for the promulgated record.
5. Supersession must link both directions: superseded → superseding and superseding → superseded.
6. Audit storage should be append-only for transition events.
7. Sensitive context such as IP or user agent should be privacy-minimized and hashed where not operationally required in raw form.

---

## 10. Freeze questions

### 10.1 Still to freeze
- exact `authentication_assurance_level` enum values
- whether event signing is required in first slice or only hash chaining
- whether `client_ip_hash` is mandatory for all sensitive transitions or only for admin/officer actions
- final shape of `ratification_decision_record`
- whether publication to both public and member surfaces produces one publication event with multiple channels or multiple linked publication events

### 10.2 Recommended default for first slice
Unless Ardtire freezes a stronger requirement, use:
- one canonical transition event per consequential transition
- append-only storage
- payload hashing required
- previous-event hash chaining required within each `record_chain_id`
- step-up assurance required for certification, ratification, publication, supersession, and membership suspension/restoration

---

## 11. Freeze statement

This document defines the minimum provenance and audit fields required on every consequential transition for the first governance slice.

No schema, API contract, or implementation should omit these fields or collapse them into unstructured notes if the system is expected to support legitimacy review, operational audit, or defensible institutional records.