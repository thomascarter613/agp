---
title: First-Slice Rule Pack
status: canonical
intended_repo_path: docs/domain/03-first-slice-rule-pack.md
scope: fat-v1-first-governance-slice
rule_pack_id: FS-RULEPACK-001
owner: domain-architecture
change_control: supersede_only
---

# First-Slice Rule Pack

## 1. Purpose

This document expresses `FS-RULEPACK-001` as concrete decision tables and state-transition guards for the first end-to-end governance slice:

**standing-qualified member → proposal → review/deliberation → ballot → tally → certification → ratification if required → publication → immutable record chain**

This file is normative for:
- standing and action eligibility
- proposal-type routing by body
- review-to-ballot readiness
- quorum and threshold formulas
- certification routing
- ratification applicability and authority
- publication event definition
- immutability points
- guard conditions on all consequential transitions

## 2. Normalization decisions

### 2.1 Membership standing normalization
To align the rule pack with the membership state machine:
- canonical membership machine states are: `pending`, `active`, `restricted`, `suspended`, `inactive`
- `inactive_reason` is required when standing = `inactive`
- allowed `inactive_reason` values for first slice are: `resigned`, `removed`

This means:
- `resigned` and `removed` remain canonical institutional reasons
- for machine purposes they are represented as `inactive` + reason code

### 2.2 Proposal types
The first slice recognizes exactly two proposal types:
- `ordinary_resolution`
- `ratified_resolution`

No other proposal type is valid in the first slice.

### 2.3 Body names
The first slice freezes these institutional body classes:
- `general_membership`
- `governance_officers`
- `ratifying_officer`

These are first-slice canonical names unless superseded by a later constitutional terminology file.

## 3. Decision table — membership-state capability matrix

| Standing state | inactive_reason | May sponsor ordinary_resolution | May sponsor ratified_resolution | May deliberate | May vote | May certify | May ratify | May publish |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| `pending` | n/a | No | No | No | No | No | No | No |
| `active` | n/a | Yes | No | Yes | Yes | No | No | No |
| `restricted` | n/a | Conditional | Conditional | Conditional | Conditional | No | No | No |
| `suspended` | n/a | No | No | No | No | No | No | No |
| `inactive` | `resigned` | No | No | No | No | No | No | No |
| `inactive` | `removed` | No | No | No | No | No | No | No |

### 3.1 Restrictions rule
`restricted` is action-specific, not globally disqualifying. A person in `restricted` standing may perform an action only if no active restriction record blocks that action.

### 3.2 Officer capability rule
Certification, ratification, and publication are not membership-standing capabilities. They are governance-control actions available only to actors holding the required officer authority in the canonical governance core.

## 4. Decision table — actor/body authority by proposal type

| Proposal type | May be sponsored by | Originating body class | Ballot-receiving body | Ratification required | Ratifying authority |
|---|---|---|---|---:|---|
| `ordinary_resolution` | standing-qualified member | `general_membership` | `general_membership` | No | n/a |
| `ratified_resolution` | authorized officer acting through governance core | `governance_officers` | `general_membership` | Yes | `ratifying_officer` |

### 4.1 Sponsorship rules
1. An `ordinary_resolution` may be submitted only by an authenticated actor whose standing is action-qualified for sponsorship.
2. A `ratified_resolution` may be submitted only by an authenticated actor with officer authority to originate that proposal type.
3. The sponsor and originating body class must be recorded at submission time and never inferred later.

### 4.2 Receiving-body rules
1. Every first-slice ballot is received by `general_membership`.
2. `ratified_resolution` has a second receiving authority after certification: `ratifying_officer`.
3. No presentation surface or CMS is a receiving body for official governance effect.

## 5. Decision table — review to ballot readiness

A proposal in `in_review` may transition to `ready_for_ballot` only if all guards below pass.

| Guard ID | Condition | Required result |
|---|---|---|
| `RB-001` | proposal exists in canonical governance core | True |
| `RB-002` | proposal state = `in_review` | True |
| `RB-003` | proposal type ∈ {`ordinary_resolution`, `ratified_resolution`} | True |
| `RB-004` | sponsor remains valid for the proposal type | True |
| `RB-005` | originating body and ballot-receiving body are resolved from the rule pack | True |
| `RB-006` | proposal title, text, rationale, and sponsor list are present | True |
| `RB-007` | proposal text freeze hash is computed | True |
| `RB-008` | applicable rule version = `FS-RULEPACK-001` | True |
| `RB-009` | no blocking review defects remain open | True |
| `RB-010` | ballot configuration exists for the resolved ballot type | True |
| `RB-011` | required review sign-off by authorized officer is recorded | True |
| `RB-012` | no unresolved integrity anomaly exists on the proposal record | True |

### 5.1 Effect of ballot readiness
On `in_review → ready_for_ballot`:
- proposal semantic text becomes immutable for that ballot cycle
- the rule version is frozen for that proposal instance
- the review sign-off event becomes immutable
- ballot-preparation may begin

## 6. Decision table — ballot types, quorum formulas, and threshold formulas

| Ballot type | Used for proposal type | Eligible denominator | Participation count | Quorum formula | Threshold formula | Outcome if quorum fails |
|---|---|---|---|---|---|---|
| `ordinary_ballot` | `ordinary_resolution` | opening eligibility snapshot size `E` | valid `yes` + `no` + `abstain` votes = `P` | `P >= max(ceil(0.20 * E), 3)` | passes iff `yes > no` | `invalid_due_to_quorum` |
| `ratified_ballot` | `ratified_resolution` | opening eligibility snapshot size `E` | valid `yes` + `no` + `abstain` votes = `P` | `P >= max(ceil(0.33 * E), 3)` | passes ballot stage iff `yes / (yes + no) >= 2/3`, with zero decisive votes = `failed` | `invalid_due_to_quorum` |

### 6.1 Formula notes
1. `abstain` counts for quorum but not for the decisive denominator.
2. Eligibility denominator is always the opening snapshot, not the live membership count.
3. A vote cast while eligible remains valid even if the member is later suspended, resigned, or removed during the same ballot window.
4. A member who becomes suspended, resigned, or removed before casting may not cast a valid vote.

## 7. Decision table — certification routing

| Condition set | Certification mode | Required actor | Result |
|---|---|---|---|
| outcome = `failed` and no integrity anomaly and no manual exception flag | Automatic | system workflow in governance core | certification may be completed automatically |
| outcome = `invalid_due_to_quorum` and no integrity anomaly and no manual exception flag | Automatic | system workflow in governance core | certification may be completed automatically |
| outcome = `passed` for any ballot type | Officer-mediated | authorized certifying officer | officer approval required |
| any integrity anomaly, duplicate-vote anomaly, missing audit event, rule-reference gap, or exception flag | Officer-mediated | authorized certifying officer | automatic certification prohibited |

### 7.1 Certification preconditions
Certification is blocked unless all of the following are true:
- ballot state = `tallied`
- eligibility snapshot exists
- final tally exists
- quorum calculation exists
- threshold calculation exists
- rule version reference exists
- required audit trail for open, cast/revise, close, and tally exists
- no unresolved integrity anomaly exists for automatic mode

### 7.2 Certification effect
On successful certification:
- proposal state becomes `certified`
- ballot state becomes `certified`
- certification record becomes immutable
- certified outcome is frozen

## 8. Decision table — ratification applicability and authority

| Proposal type | Certified outcome | Ratification required | Ratifying authority | Effect if ratified | Effect if denied |
|---|---|---:|---|---|---|
| `ordinary_resolution` | `passed` | No | n/a | proceed directly to publication | n/a |
| `ordinary_resolution` | `failed` or `invalid_due_to_quorum` | No | n/a | proceed directly to publication | n/a |
| `ratified_resolution` | `passed` | Yes | `ratifying_officer` | proposal enters `ratified` and may publish | proposal may not publish as passed; denial record is preserved |
| `ratified_resolution` | `failed` or `invalid_due_to_quorum` | No | n/a | proceed directly to publication | n/a |

### 8.1 Ratification rule
Ratification is a distinct post-certification act. It may not be collapsed into certification or publication.

### 8.2 Ratification guard
A `certified → ratified` transition is valid only if:
- proposal type = `ratified_resolution`
- certified outcome = `passed`
- actor holds `ratifying_officer` authority
- certification record exists and is immutable
- ratification rationale is recorded

## 9. Decision table — official publication event

| Candidate event | Counts as official publication? | Reason |
|---|---:|---|
| creation of canonical gazette entry in governance core with publication timestamp and immutable payload hash | Yes | this is the formal publication event |
| replication to CMS | No | mirror only |
| replication to member portal | No | mirror only |
| replication to public site | No | mirror only |
| search indexing | No | derivative only |
| draft preview of publication payload | No | not an official act |

### 9.1 Publication preconditions
A proposal may publish only if:
- proposal state = `certified` for non-ratified matters, or `ratified` where ratification is required
- publication payload exists
- publication actor holds publication authority
- required linked records exist: proposal, ballot, tally, certification, and ratification if applicable

### 9.2 Publication effect
On publication:
- a canonical gazette entry is created
- proposal state becomes `published`
- publication record becomes immutable
- public and member-facing mirrors may consume the published record

## 10. Decision table — immutability schedule

| Record class | Becomes immutable at | Immutable scope |
|---|---|---|
| transition event | immediately upon write | full event payload |
| proposal submission snapshot | `draft → submitted` | submitted payload snapshot |
| review sign-off record | `in_review → ready_for_ballot` | sign-off payload and linked proposal text hash |
| proposal semantic text for current ballot cycle | `in_review → ready_for_ballot` | title, text, rationale, proposal type, sponsor list |
| eligibility snapshot | `prepared → open` | full voter-eligibility set and denominator |
| individual vote event | immediately upon vote write | the event itself; later revisions create new vote events |
| ballot close record | `open → closed` | close timestamp and closer identity |
| tally record | `closed → tallied` | tally values and computed outcome |
| certification record | successful certification | certification payload and certified outcome |
| ratification record | ratification decision write | ratification payload and decision |
| gazette entry / publication record | successful publication | full publication payload |
| supersession link | supersession write | predecessor/successor linkage |
| superseded canonical record | supersession write | prior record remains immutable and archived |

### 10.1 Edit rule
No immutable record may be altered in place to change meaning. Corrections require a new record and an explicit supersession relation.

## 11. Membership transition guards

| From | To | Trigger event | Guards |
|---|---|---|---|
| `pending` | `active` | `membership_activated` | actor has authority; required membership approval conditions satisfied |
| `pending` | `inactive` (`resigned` or `removed`) | `membership_closed_without_activation` | actor has authority; closure basis recorded |
| `active` | `restricted` | `membership_restricted` | actor has authority; restriction basis recorded; blocked actions enumerated |
| `restricted` | `active` | `membership_restriction_lifted` | actor has authority; lift basis recorded |
| `active` | `suspended` | `membership_suspended` | actor has authority; suspension basis and rationale recorded |
| `restricted` | `suspended` | `membership_suspended` | actor has authority; suspension basis and rationale recorded |
| `suspended` | `active` | `membership_restored` | actor has authority; restoration basis recorded |
| `active` | `inactive` (`resigned`) | `membership_resigned` | resignation basis recorded |
| `active` | `inactive` (`removed`) | `membership_removed` | actor has authority; removal basis recorded |

### 11.1 Membership transition effects
1. Future sponsorship and voting eligibility are recalculated prospectively.
2. Existing vote events are not retroactively invalidated by later suspension or inactivation.
3. Every membership transition writes an immutable transition event.

## 12. Proposal transition guards

| From | To | Trigger event | Guards |
|---|---|---|---|
| `draft` | `submitted` | `proposal_submitted` | sponsor eligible for proposal type; required fields present; originating body resolved |
| `submitted` | `in_review` | `proposal_review_started` | authorized review actor; canonical proposal record exists |
| `in_review` | `ready_for_ballot` | `proposal_cleared_for_ballot` | all `RB-*` guards pass |
| `ready_for_ballot` | `on_ballot` | `ballot_opened_for_proposal` | ballot record exists; eligibility snapshot created; ballot opened successfully |
| `on_ballot` | `closed` | `ballot_closed_for_proposal` | linked ballot state = `closed` |
| `closed` | `certified` | `proposal_result_certified` | linked ballot state = `certified`; certification succeeded |
| `certified` | `ratified` | `proposal_ratified` | proposal type = `ratified_resolution`; certified outcome = `passed`; ratification succeeded |
| `certified` | `published` | `proposal_published` | proposal type = `ordinary_resolution` or certified outcome ≠ `passed`; publication succeeded |
| `ratified` | `published` | `proposal_published` | publication succeeded |
| `published` | `superseded` | `proposal_superseded` | successor record exists; supersession rationale recorded |

### 12.1 Proposal invalid transition rule
A proposal may not move to `ready_for_ballot`, `on_ballot`, `certified`, `ratified`, or `published` unless the immediately preceding prerequisite state already holds.

## 13. Ballot transition guards

| From | To | Trigger event | Guards |
|---|---|---|---|
| `prepared` | `open` | `ballot_opened` | linked proposal state = `ready_for_ballot`; eligibility snapshot written; opening actor authorized |
| `open` | `closed` | `ballot_closed` | scheduled close reached or authorized close executed |
| `closed` | `tallied` | `ballot_tallied` | all valid vote events resolved; tally computed; quorum and threshold formulas applied |
| `tallied` | `certified` | `ballot_certified` | certification preconditions pass and certification succeeds |

### 13.1 Vote-cast guard
A vote write is valid only if:
- ballot state = `open`
- actor appears on immutable eligibility snapshot
- actor is not suspended or inactive at cast time
- actor has not already cast an unreplaced final vote event

## 14. Certification transition guards

| From | To | Trigger event | Guards |
|---|---|---|---|
| `pending_certification` | `certified` | `certification_completed` | certification routing table permits automatic or officer-mediated certification and all preconditions pass |
| `pending_certification` | `certification_blocked` | `certification_blocked` | integrity anomaly, missing evidence, or exception flag exists |

### 14.1 Certification machine note
`pending_certification` and `certification_blocked` are control states for the certification record, not proposal states.

## 15. Publication transition guards

| From | To | Trigger event | Guards |
|---|---|---|---|
| `pending_publication` | `published` | `gazette_entry_created` | publication preconditions pass; immutable publication payload hash recorded |
| `pending_publication` | `publication_blocked` | `publication_blocked` | prerequisite record missing, publication authority missing, or payload integrity failure |

### 15.1 Publication machine note
`pending_publication` and `publication_blocked` are control states for the publication record, not proposal states.

## 16. Supersession transition guards

| From | To | Trigger event | Guards |
|---|---|---|---|
| any finalized canonical record | superseded | `record_superseded` | successor record exists; supersession rationale recorded; predecessor and successor linkage written immutably |

### 16.1 Supersession rule
Supersession never deletes or rewrites the predecessor. It changes only current-operativity, not history.

## 17. First-slice defaults now frozen

The following first-slice choices are frozen by this document:

1. `ordinary_resolution` and `ratified_resolution` are the only valid proposal types.
2. `ordinary_resolution` may be sponsored by standing-qualified members.
3. `ratified_resolution` may be sponsored only by authorized officers.
4. `ordinary_ballot` quorum = `max(ceil(0.20 * E), 3)`.
5. `ratified_ballot` quorum = `max(ceil(0.33 * E), 3)`.
6. `ordinary_ballot` passes iff `yes > no`.
7. `ratified_ballot` passes ballot stage iff `yes / (yes + no) >= 2/3`.
8. Failed and quorum-invalid outcomes may certify automatically when no exception flag or integrity anomaly exists.
9. Passed outcomes require officer-mediated certification.
10. `ratified_resolution` requires ratification only when the certified outcome is `passed`, and the ratifying authority is `ratifying_officer`.
11. Official publication occurs only on canonical gazette-entry creation in the governance core.
12. Finalized records are corrected only by supersession.

## 18. Implementation constraints derived from this rule pack

1. Schema must store standing, inactive reason, restriction scope, originating body class, receiving body class, eligibility snapshot, rule version, quorum result, threshold result, certification mode, ratification decision, publication payload hash, and supersession links.
2. API must expose distinct commands for submit, review-start, clear-for-ballot, open ballot, close ballot, tally, certify, ratify, publish, and supersede.
3. UI may render friendlier labels but must map one-to-one to these canonical terms.
4. No surface other than the governance core may perform legitimacy-bearing writes.