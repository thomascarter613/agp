# Ardtire Fat v1 MVP — Canonical State Machines

**Status:** DRAFT FOR FREEZE  
**Scope:** first end-to-end governance slice  
**Depends on:**
- frozen minimum canonical vocabulary
- fat v1 authority map
- first-slice rule pack

This document defines the canonical state machines for:
1. membership
2. proposal
3. ballot
4. certification
5. publication
6. supersession

These machines are normative for the first governance slice. Implementations may add derived technical statuses, but they may not change or replace canonical states without a formal revision.

---

## 1. Global machine rules

### 1.1 Canonical state rule
Each machine has a single canonical state at a time for each record instance.

### 1.2 Explicit transition rule
A state change is valid only if:
- the transition is explicitly allowed below
- all listed guards pass
- the transition is recorded as an audit event
- any required rationale is captured
- the applicable rule version is known

### 1.3 No silent mutation rule
No canonical transition may be implied by UI behavior, background automation, or data shape alone.

### 1.4 Terminal state rule
A terminal state may not transition further unless the machine explicitly allows recovery or supersession.

### 1.5 Cross-machine consistency rule
If one machine depends on another, the dependent transition is invalid unless the prerequisite machine state already holds.

### 1.6 Finalization rule
Any state identified as finalized prohibits in-place semantic editing of the finalized record. Correction occurs through a later machine transition or through supersession.

---

## 2. Membership state machine

### 2.1 Purpose
Determines governance-relevant standing for proposal and ballot eligibility.

### 2.2 Canonical states
- `pending`
- `active`
- `suspended`
- `inactive`

### 2.3 State meanings
- `pending` — recognized in the membership domain but not yet granted active standing
- `active` — standing-qualified by default unless another rule removes eligibility in context
- `suspended` — membership exists but governance actions are blocked under the active rule version
- `inactive` — not currently entitled to governance participation

### 2.4 Allowed transitions

#### `pending -> active`
**Event:** membership_activated  
**Guards:**
- required membership approval conditions are satisfied
- actor has authority to activate membership
**Effects:**
- member becomes standing-qualified unless another rule limits eligibility
- activation audit event recorded

#### `pending -> inactive`
**Event:** membership_closed_without_activation  
**Guards:**
- activation will not proceed
- actor has authority to close or deny
**Effects:**
- record remains historical
- closure rationale recorded

#### `active -> suspended`
**Event:** membership_suspended  
**Guards:**
- suspension basis exists under applicable rules
- actor has authority to suspend
- rationale captured
**Effects:**
- proposer and voter eligibility blocked prospectively
- suspension audit event recorded

#### `suspended -> active`
**Event:** membership_restored  
**Guards:**
- restoration basis exists
- actor has authority to restore
- rationale captured
**Effects:**
- standing-qualified status restored prospectively
- restoration audit event recorded

#### `active -> inactive`
**Event:** membership_inactivated  
**Guards:**
- resignation, expiry, removal, or equivalent basis exists
- actor has authority
**Effects:**
- participation rights removed prospectively
- inactivation audit event recorded

#### `inactive -> active`
**Event:** membership_reactivated  
**Guards:**
- reactivation basis exists
- actor has authority
**Effects:**
- standing-qualified status restored prospectively
- reactivation audit event recorded

### 2.5 Forbidden transitions
- `pending -> suspended`
- `suspended -> pending`
- `inactive -> pending`

### 2.6 Terminal states
None for first slice. `inactive` is non-terminal because reactivation may be allowed.

### 2.7 Eligibility interpretation rule
Membership standing affects future proposal submission and voting eligibility.  
⚠ Treatment of already-cast votes after a later suspension depends on the rule pack and is not determined by this machine alone.

---

## 3. Proposal state machine

### 3.1 Purpose
Represents the authoritative institutional lifecycle of a governance matter.

### 3.2 Canonical states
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

### 3.3 State meanings
- `draft` — working state; not yet institutionally pending
- `submitted` — formally entered into governance processing
- `in_review` — undergoing controlled readiness review
- `ready_for_ballot` — review completed and eligible for ballot creation/opening
- `on_ballot` — currently associated with an open or active ballot
- `closed` — ballot window closed; outcome not yet certified
- `certified` — result validated under rules
- `ratified` — additional post-certification approval completed where required
- `published` — officially promulgated via publication event
- `superseded` — replaced by a later canonical record or act

### 3.4 Allowed transitions

#### `draft -> submitted`
**Event:** proposal_submitted  
**Guards:**
- sponsor exists
- eligible proposer confirmed under active rule version
- required proposal fields complete
**Effects:**
- submission timestamp recorded
- rule version snapshot recorded
- proposal enters institutional workflow

#### `submitted -> in_review`
**Event:** proposal_review_started  
**Guards:**
- actor has review authority
**Effects:**
- review responsibility assigned or logged

#### `in_review -> ready_for_ballot`
**Event:** proposal_approved_for_ballot  
**Guards:**
- completeness checks pass
- proposal type assigned
- applicable rule version assigned
- no blocking exception remains unresolved
**Effects:**
- proposal becomes ballot-eligible
- readiness audit event recorded

#### `in_review -> draft`
**Event:** proposal_returned_to_draft  
**Guards:**
- revision is required before ballot readiness
- actor has authority
- rationale captured
**Effects:**
- proposal exits active institutional review and returns to sponsor work state

#### `ready_for_ballot -> on_ballot`
**Event:** ballot_opened_for_proposal  
**Guards:**
- linked ballot exists
- ballot state is `open`
**Effects:**
- proposal enters active vote state

#### `on_ballot -> closed`
**Event:** ballot_closed_for_proposal  
**Guards:**
- linked ballot state is `closed`
**Effects:**
- proposal awaits certification

#### `closed -> certified`
**Event:** proposal_result_certified  
**Guards:**
- linked ballot state is `certified`
- certification machine state is `certified`
- certification basis is complete
**Effects:**
- proposal result becomes formally validated

#### `certified -> ratified`
**Event:** proposal_ratified  
**Guards:**
- proposal type requires ratification under active rule version
- ratifying authority action completed validly
**Effects:**
- proposal gains ratified status
- ratification provenance recorded

#### `certified -> published`
**Event:** proposal_published_without_ratification  
**Guards:**
- proposal type does not require ratification
- publication machine state becomes `published`
**Effects:**
- published record created or linked

#### `ratified -> published`
**Event:** proposal_published_after_ratification  
**Guards:**
- publication machine state becomes `published`
**Effects:**
- published record created or linked

#### `published -> superseded`
**Event:** proposal_superseded  
**Guards:**
- valid superseding record exists
- supersession basis recorded
**Effects:**
- proposal remains historical but non-operative where superseded
- supersession chain linked

### 3.5 Forbidden transitions
- `draft -> ready_for_ballot`
- `submitted -> ready_for_ballot`
- `ready_for_ballot -> certified`
- `on_ballot -> certified`
- `closed -> published`
- `published -> certified`
- any direct transition into `superseded` except from `published`

### 3.6 Terminal states
- `superseded` is terminal
- `published` is terminal unless later superseded

### 3.7 Cross-machine dependency rules
- proposal cannot enter `on_ballot` unless linked ballot is `open`
- proposal cannot enter `certified` unless certification machine is `certified`
- proposal cannot enter `published` unless publication machine is `published`

---

## 4. Ballot state machine

### 4.1 Purpose
Represents the authoritative voting lifecycle for one proposal under one rule version.

### 4.2 Canonical states
- `prepared`
- `open`
- `closed`
- `tallied`
- `certified`

### 4.3 State meanings
- `prepared` — ballot exists but is not yet accepting votes
- `open` — eligible voters may cast votes
- `closed` — vote casting has ended
- `tallied` — valid votes counted and preliminary outcome computed
- `certified` — tally and outcome formally confirmed as valid

### 4.4 Allowed transitions

#### `prepared -> open`
**Event:** ballot_opened  
**Guards:**
- linked proposal state is `ready_for_ballot`
- opening actor has authority
- opening time is recorded
- eligible voter basis is established under active rule version
**Effects:**
- vote casting enabled
- proposal may enter `on_ballot`

#### `open -> closed`
**Event:** ballot_closed  
**Guards:**
- closing condition satisfied by scheduled close or authorized close event
- closing actor or system authority valid
**Effects:**
- vote casting disabled
- closure timestamp recorded

#### `closed -> tallied`
**Event:** ballot_tallied  
**Guards:**
- all valid votes counted
- invalid or rejected vote handling completed
- quorum and threshold computation executed under stored rule version
**Effects:**
- preliminary outcome recorded
- decision basis assembled

#### `tallied -> certified`
**Event:** ballot_certified  
**Guards:**
- certification machine is `certified`
- tally basis, quorum basis, threshold basis, and eligibility basis are complete
**Effects:**
- ballot result becomes final for governance purposes

### 4.5 Forbidden transitions
- `prepared -> closed`
- `open -> tallied`
- `closed -> certified`
- `prepared -> certified`
- `certified -> any other state`

### 4.6 Terminal states
- `certified` is terminal

### 4.7 Ballot integrity rules
- one ballot applies to one proposal for the first slice
- one rule version governs one ballot from opening through certification
- after `open`, voter eligibility and rule-basis behavior are determined only according to stored rule version and explicit exception handling

---

## 5. Certification state machine

### 5.1 Purpose
Separates formal result validation from ballot closure and from publication.

### 5.2 Canonical states
- `pending`
- `under_review`
- `certified`
- `rejected`

### 5.3 State meanings
- `pending` — ballot is closed or tallied, but formal certification has not begun or completed
- `under_review` — certification basis is actively being checked
- `certified` — outcome formally validated under the active rule version
- `rejected` — certification failed because procedural or legitimacy requirements were not satisfied

### 5.4 Allowed transitions

#### `pending -> under_review`
**Event:** certification_review_started  
**Guards:**
- linked ballot state is `closed` or `tallied`
- certification actor has authority
**Effects:**
- certification review begins

#### `under_review -> certified`
**Event:** certification_completed  
**Guards:**
- linked ballot state is `tallied`
- rule basis complete
- eligibility basis complete
- quorum basis complete
- threshold basis complete
- no unresolved blocking exception exists
**Effects:**
- certification provenance recorded
- linked ballot may enter `certified`
- linked proposal may enter `certified`

#### `under_review -> rejected`
**Event:** certification_rejected  
**Guards:**
- certification defect identified
- rationale captured
**Effects:**
- certification failure recorded
- linked proposal cannot advance to certified or published state

### 5.5 Forbidden transitions
- `pending -> certified`
- `pending -> rejected`
- `certified -> any other state`
- `rejected -> certified` without a new certification instance or formal recovery process

### 5.6 Terminal states
- `certified` is terminal
- `rejected` is terminal for the certification instance

### 5.7 Recovery rule
⚠ If Ardtire wants remediation after certification failure, model it as a new certification attempt or as a return path at proposal/ballot level; do not reopen a terminal certification instance silently.

---

## 6. Publication state machine

### 6.1 Purpose
Separates official promulgation from certification and from ratification.

### 6.2 Canonical states
- `pending`
- `ready`
- `published`
- `withdrawn`

### 6.3 State meanings
- `pending` — publication prerequisites are not yet complete
- `ready` — prerequisites complete; publication may occur
- `published` — official publication event completed
- `withdrawn` — publication package withdrawn before publication

### 6.4 Allowed transitions

#### `pending -> ready`
**Event:** publication_readied  
**Guards:**
- linked proposal is `certified` and does not require ratification, or linked proposal is `ratified`
- gazette payload complete
- publication actor has authority
**Effects:**
- publication package becomes issuable

#### `ready -> published`
**Event:** publication_executed  
**Guards:**
- publication event performed
- publication timestamp recorded
- publication record identifier assigned
**Effects:**
- gazette entry becomes canonical published record
- linked proposal may enter `published`

#### `ready -> withdrawn`
**Event:** publication_withdrawn_before_issue  
**Guards:**
- publication has not occurred
- actor has authority
- rationale captured
**Effects:**
- publication package halted without creating a published record

### 6.5 Forbidden transitions
- `pending -> published`
- `published -> ready`
- `published -> withdrawn`
- `withdrawn -> published` without a new readiness cycle

### 6.6 Terminal states
- `published` is terminal
- `withdrawn` is terminal for the publication instance

### 6.7 Publication rule
Publication is the act that creates the official public-facing canonical record. It must never be inferred merely because certification or ratification happened.

---

## 7. Supersession state machine

### 7.1 Purpose
Preserves historical integrity when a finalized published record must be replaced.

### 7.2 Canonical states
- `none`
- `pending_supersession`
- `superseded`

### 7.3 State meanings
- `none` — no supersession action exists for the record
- `pending_supersession` — a valid superseding action is being prepared but the record remains operative
- `superseded` — a later canonical record has replaced the record for operative purposes

### 7.4 Allowed transitions

#### `none -> pending_supersession`
**Event:** supersession_initiated  
**Guards:**
- target record is finalized and published
- supersession basis exists
- actor has authority
- intended superseding record type is identified
**Effects:**
- pending supersession rationale recorded

#### `pending_supersession -> superseded`
**Event:** supersession_completed  
**Guards:**
- superseding record exists and is canonical
- linkage between original and superseding record established
- effective replacement basis recorded
**Effects:**
- original record remains historical
- operative status moves to superseding record
- record chain updated

### 7.5 Forbidden transitions
- `none -> superseded`
- `superseded -> any other state`

### 7.6 Terminal states
- `superseded` is terminal

### 7.7 Supersession integrity rules
- supersession does not delete or rewrite original finalized content
- superseding record must reference the superseded record
- user-facing interfaces must preserve both historical visibility and operative-status clarity

---

## 8. Cross-machine orchestration rules

### 8.1 First-slice happy path
1. membership record reaches `active`
2. proposal moves `draft -> submitted -> in_review -> ready_for_ballot`
3. ballot moves `prepared -> open`
4. proposal moves `ready_for_ballot -> on_ballot`
5. ballot moves `open -> closed -> tallied`
6. certification moves `pending -> under_review -> certified`
7. ballot moves `tallied -> certified`
8. proposal moves `on_ballot -> closed -> certified`
9. if ratification required, proposal moves `certified -> ratified`
10. publication moves `pending -> ready -> published`
11. proposal moves `certified -> published` or `ratified -> published`
12. if later replaced, supersession moves `none -> pending_supersession -> superseded`

### 8.2 Ratification rule
Ratification is modeled as a proposal-level control, not as a separate first-slice canonical machine. The proposal state machine carries `ratified` because ratification affects proposal operability before publication.

### 8.3 Invalid orchestration examples
- publishing before certification
- ratifying after publication
- certifying without completed tally basis
- placing proposal on ballot before proposal is `ready_for_ballot`
- superseding an unpublished record through the canonical supersession machine

---

## 9. Suggested canonical transition event names

### Membership
- `membership_activated`
- `membership_closed_without_activation`
- `membership_suspended`
- `membership_restored`
- `membership_inactivated`
- `membership_reactivated`

### Proposal
- `proposal_submitted`
- `proposal_review_started`
- `proposal_approved_for_ballot`
- `proposal_returned_to_draft`
- `ballot_opened_for_proposal`
- `ballot_closed_for_proposal`
- `proposal_result_certified`
- `proposal_ratified`
- `proposal_published_without_ratification`
- `proposal_published_after_ratification`
- `proposal_superseded`

### Ballot
- `ballot_opened`
- `ballot_closed`
- `ballot_tallied`
- `ballot_certified`

### Certification
- `certification_review_started`
- `certification_completed`
- `certification_rejected`

### Publication
- `publication_readied`
- `publication_executed`
- `publication_withdrawn_before_issue`

### Supersession
- `supersession_initiated`
- `supersession_completed`

---

## 10. Implementation constraints derived from the machines

1. Store canonical state separately for each machine-bearing entity.
2. Persist transition history as immutable audit events.
3. Enforce transition guards at the governance core, not only in UI.
4. Store rule version snapshots at the points where eligibility, tally, certification, and publication depend on them.
5. Prevent in-place mutation of finalized published records.
6. Model proposal state, ballot state, certification state, publication state, and supersession state as distinct concerns even when linked to one proposal.

---

## 11. Freeze notes

This document is ready to drive:
- schema field design
- transition command design
- service-layer guard enforcement
- audit event taxonomy
- API contract shape

⚠ Before hard schema freeze, Ardtire should still settle:
- whether `inactive` should split into `resigned` and `expired`
- whether proposal withdrawal/cancellation is needed in first slice
- whether certification rejection triggers a proposal return path or a dead-end outcome
- whether publication withdrawal should exist in first slice or be excluded for simplicity