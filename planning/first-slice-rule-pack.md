# 04 — First-Slice Rule Pack

## Status
- **Document status:** Draft
- **Rule pack ID:** `FS-RULEPACK-001`
- **Applies to:** first end-to-end governance slice only
- **Scope:** standing, eligibility, quorum, thresholds, certification, ratification, publication
- **Normative force:** implementation draft pending constitutional/business-rule freeze

## 1. Purpose

This rule pack defines the minimum governance rules required to run the first complete institutional slice:

**standing-qualified member → proposal → review/deliberation → ballot → tally → certification → ratification if required → publication → immutable record chain**

It is designed to be strict enough for schema, API, state machine, and audit modeling, while remaining honest about where Ardtire-specific constitutional text still has to replace provisional defaults.

## 2. Precedence and interpretation

1. **Canonical vocabulary controls.** Terms in the frozen minimum canonical vocabulary govern interpretation.
2. **Rule version controls outcome validity.** Every ballot, tally, certification, ratification, and publication event must reference `FS-RULEPACK-001` or its successor.
3. **Explicit rule beats implied practice.** No administrator habit, UI behavior, or operational shortcut may override this rule pack.
4. **Higher-order constitutional text supersedes this draft once frozen.** Until then, this rule pack is the implementation baseline.
5. **Silence is not permission.** If a consequential action is not expressly allowed by this rule pack or a higher rule source, it is disallowed.

## 3. First-slice proposal types

The first slice recognizes exactly two proposal types:

1. **ordinary_resolution**
   - default governance matter for the first proving slice
   - no ratification step required after certification

2. **ratified_resolution**
   - same base path as ordinary_resolution
   - includes a distinct ratification step after certification and before publication

⚠ **Uncertain:** this two-type model is intentionally minimal and may be too narrow for the final Ardtire constitutional model if additional matter classes are required.

## 4. Standing rules

### ST-001 — Standing states
The first slice recognizes these membership standing values:
- `pending`
- `active`
- `restricted`
- `suspended`
- `resigned`
- `removed`

### ST-002 — Standing-qualified status
A member is **standing-qualified** only if all of the following are true at the relevant decision point:
1. standing is `active`
2. membership is not under restriction that blocks the specific action
3. membership has not been suspended, resigned, or removed
4. account identity is linked to a valid member record

### ST-003 — Restricted standing
`restricted` standing is not globally disqualifying by itself. It disqualifies only the actions explicitly marked as blocked by the restriction record.

### ST-004 — Suspended, resigned, removed
A member in `suspended`, `resigned`, or `removed` standing is not a standing-qualified member for proposing, voting, certifying, ratifying, or publishing.

### ST-005 — Standing decision source
Standing is determined only by the canonical membership/standing authority, not by the identity provider, UI cache, or presentation layer.

## 5. Eligibility rules

### EL-001 — Eligible proposer
A member is an **eligible proposer** if, at proposal submission time:
1. the member is standing-qualified
2. the member is authenticated as the acting principal
3. the proposal type is allowed for that member under the active rule version
4. no active restriction record bars proposal submission

### EL-002 — Eligible voter roll
At ballot opening, the system must create an **eligibility snapshot** containing every standing-qualified member eligible to vote on that ballot under the active rule version.

### EL-003 — Voter validity at cast time
A vote is valid only if, at the time it is cast:
1. the actor appears on the ballot's eligibility snapshot
2. the actor remains not suspended, resigned, or removed
3. the actor has not already cast a final vote on that ballot
4. the ballot is in `open` state

### EL-004 — Snapshot denominator
Unless a later rule version says otherwise, quorum is calculated against the ballot opening eligibility snapshot, not against live membership counts after the ballot opens.

### EL-005 — Mid-ballot standing changes
If a member is on the eligibility snapshot but becomes `suspended`, `resigned`, or `removed` before casting a vote, the member may not cast a valid vote.

### EL-006 — Existing cast votes after later disqualification
If a member cast a valid vote while eligible and is later suspended, resigned, or removed during the same ballot window, that vote remains valid unless a separate voiding rule is invoked by a higher-order rule source.

⚠ **Uncertain:** the treatment of already-cast votes after later disqualification is a constitutional policy choice. This draft preserves vote stability unless a distinct voiding rule is later adopted.

## 6. Ballot and vote rules

### BV-001 — Ballot choices
The first slice supports exactly three ballot responses:
- `yes`
- `no`
- `abstain`

### BV-002 — One member, one final vote
Each eligible voter may have only one final counted vote per ballot.

### BV-003 — Vote revision during open window
For the first slice, a voter may change their vote while the ballot remains `open`; only the last valid vote submitted before closure is counted.

### BV-004 — Closure effect
When the ballot enters `closed` state, no further vote may be cast or revised.

## 7. Quorum rules

### Q-001 — Quorum denominator
Quorum is measured against the total number of eligible voters in the ballot opening snapshot.

### Q-002 — Quorum participation count
For quorum purposes, a participating voter is one who has cast a valid `yes`, `no`, or `abstain` vote before ballot closure.

### Q-003 — Ordinary resolution quorum
For `ordinary_resolution`, quorum is satisfied when:
- participation is **at least 20%** of the eligible voter snapshot, **rounded up**, and
- participation is **not less than 3 valid votes**

### Q-004 — Ratified resolution quorum
For `ratified_resolution`, quorum is satisfied when:
- participation is **at least 33%** of the eligible voter snapshot, **rounded up**, and
- participation is **not less than 3 valid votes**

### Q-005 — Failure for lack of quorum
If the required quorum is not satisfied at ballot closure, the computed outcome is `invalid_due_to_quorum` and the proposal may not proceed to certification as passed or failed.

⚠ **Uncertain:** the numeric quorum values are provisional defaults chosen to make the first slice buildable. They should be replaced if Ardtire constitutional text adopts different participation requirements.

## 8. Threshold rules

### T-001 — Decisive vote set
Pass/fail thresholds are calculated from `yes` and `no` votes only. `abstain` counts for quorum but not for the decisive numerator or denominator.

### T-002 — Ordinary resolution threshold
An `ordinary_resolution` **passes** if:
- quorum is satisfied, and
- `yes_votes > no_votes`

Otherwise it **fails**.

### T-003 — Ratified resolution threshold
A `ratified_resolution` **passes ballot stage** if:
- quorum is satisfied, and
- `yes_votes >= 2/3` of decisive votes (`yes + no`)

Otherwise it **fails**.

### T-004 — Zero decisive votes
If quorum is somehow satisfied entirely through abstentions and there are zero decisive votes, the outcome is `failed`.

### T-005 — Outcome vocabulary
The first slice uses these outcomes only:
- `passed`
- `failed`
- `invalid_due_to_quorum`

## 9. Certification rules

### C-001 — Certification purpose
Certification is the formal confirmation that the ballot result is valid under the rule version, eligibility basis, quorum basis, threshold basis, ballot timing, and audit controls.

### C-002 — Preconditions for certification
A ballot may be certified only if all of the following are true:
1. ballot state is `tallied`
2. rule version is recorded
3. eligibility snapshot is recorded
4. final tally is recorded
5. quorum calculation is recorded
6. threshold calculation is recorded
7. audit trail exists for ballot opening, vote submissions, ballot closure, and tally generation
8. no unresolved integrity anomaly exists

### C-003 — Certifying authority
Certification must be executed by the designated certifying authority in the canonical governance core.

For the first slice, this authority should be modeled as either:
- a human **certifying officer** acting through the governance core, or
- a system-controlled certification workflow requiring explicit officer approval

### C-004 — Certification result
Certification produces one of two governance effects:
1. confirms a valid `passed` or `failed` outcome, or
2. confirms `invalid_due_to_quorum`

### C-005 — Certification block
Certification must be blocked if duplicate-vote anomalies, missing audit events, missing rule references, or inconsistent tallies are detected.

## 10. Ratification rules

### R-001 — Ratification applicability
Ratification is required only when the proposal type or active rule version explicitly requires it.

### R-002 — Ordinary resolution ratification
`ordinary_resolution` does **not** require ratification.

### R-003 — Ratified resolution ratification
`ratified_resolution` requires a distinct ratification act after certification and before publication.

### R-004 — Ratifying authority
Ratification must be performed by the designated ratifying authority recorded in the proposal or rule context.

For the first slice, this should be modeled as a named institutional authority such as:
- ratifying officer
- ratifying body chair
- designated constitutional approver

### R-005 — Separation of acts
Certification and ratification are distinct acts and may not be collapsed into a single generic approval step.

### R-006 — Effective outcome with ratification
For a proposal requiring ratification, a certified ballot result is not yet the final effective outcome until ratification succeeds.

### R-007 — Failed or denied ratification
If ratification is required and is denied, the proposal does not proceed to publication as passed. The system must preserve the certified ballot result and the denied ratification event in the record chain.

⚠ **Uncertain:** the identity of the ratifying authority is not yet frozen in the project context and must be explicitly decided before implementation freeze.

## 11. Publication rules

### P-001 — Publication purpose
Publication is the formal act that creates the official promulgated record of the completed governance matter.

### P-002 — Publication preconditions
A proposal may be published only if:
1. certification is complete, and
2. ratification is complete where required, and
3. a publication payload exists containing the canonical proposal record, ballot result, rule version, and linked record-chain identifiers

### P-003 — Publication authority
Publication must occur through the canonical governance core. Public site, CMS, and member portal may mirror the published result but may not originate it.

### P-004 — Gazette entry creation
Publication creates a canonical gazette entry that includes at minimum:
- proposal identifier
- proposal type
- final proposal state
- ballot identifier
- certified outcome
- quorum result
- decisive tally
- rule version
- certification event reference
- ratification event reference if applicable
- publication timestamp
- supersession pointer if later replaced

### P-005 — Publication timing
For the first slice, publication should occur **within 24 hours** of the proposal reaching an effective outcome.

### P-006 — Effect of publication
Publication does not retroactively change the validity of certification or ratification. It creates the official promulgated public-facing record and advances the proposal to `published` state.

### P-007 — Immutability after publication
A published canonical record is immutable. Corrections must occur only through supersession and linked successor records.

## 12. Supersession and archival rules

### S-001 — No silent overwrite
No certified, ratified, or published record may be edited in place to alter meaning.

### S-002 — Superseding record requirement
Any correction to a finalized record must produce a new canonical record linked to the prior record through an explicit supersession relation.

### S-003 — Archive semantics
Superseded records remain archived and retrievable as part of institutional history; they do not disappear from the record chain.

## 13. Minimal state transition implications

This rule pack implies these minimum state progressions for the first slice:

### Proposal
`draft → submitted → in_review → ready_for_ballot → on_ballot → closed → certified → ratified (if required) → published`

### Ballot
`prepared → open → closed → tallied → certified`

## 14. Implementation constraints derived from this rule pack

1. The schema must store **rule version**, **eligibility snapshot**, **quorum result**, **threshold result**, **certification event**, **ratification event if applicable**, **publication event**, and **supersession links**.
2. The API must distinguish **proposal state**, **ballot state**, and **outcome** as separate concepts.
3. Authorization must combine role/authority checks with standing and contextual eligibility.
4. Audit logging must exist for every consequential transition and decision basis.
5. Public and member-facing surfaces must consume published canonical records rather than synthesizing their own governance truth.

## 15. Freeze-needed decisions before implementation lock

The following decisions remain open and should be frozen before code generation is treated as final:

1. exact quorum percentages if Ardtire constitutional text differs from the provisional defaults
2. exact ratifying authority for `ratified_resolution`
3. whether later suspension can void already-cast votes
4. whether additional proposal types are required in the first release
5. whether publication timing must be immediate, same-day, or officer-controlled

## 16. Draft conclusion

`FS-RULEPACK-001` is a buildable first-slice rule pack. It is intentionally minimal, explicit, and implementation-shaped: it fixes standing, proposer and voter eligibility, quorum denominators, passage thresholds, certification preconditions, ratification conditions, publication authority, and immutability/supersession behavior strongly enough to drive the next artifacts while clearly identifying the constitutional choices that still need formal freeze.