# Minimum Canonical Vocabulary Freeze — First Governance Slice

**Status:** FROZEN
**Applies to:** the first end-to-end governance slice only
**Purpose:** stabilize meaning before rule modeling, schema design, API design, and workflow implementation

## 1. Scope of this freeze

This vocabulary governs the first slice:

**Standing-qualified member → proposal → controlled review/deliberation → ballot → tally → certification → ratification if required → publication → immutable record chain**

Any term not defined here is **non-canonical for the first slice** until explicitly added.

---

## 2. Authority terms

### Canonical Governance State

The authoritative institutional state stored in the governance core and treated as the sole source of truth for official statuses, decisions, and records.

### Canonical Record

A governance record recognized by the system as official and governed by immutability and supersession rules.

### Non-Canonical Surface

Any interface or subsystem that may display, collect, or assist with governance activity but does not itself determine official institutional state.

### Authority Map

The formal assignment of which surface may create, validate, certify, ratify, publish, mirror, or archive each artifact class.

### Official Act

A governance action whose institutional effect is recognized by the canonical governance state under applicable rules.

---

## 3. Actor and eligibility terms

### Member

A person recognized by the Society within the membership domain.

### Membership Standing

The member’s governance-relevant institutional status for eligibility purposes.

### Standing-Qualified Member

A member whose current standing satisfies the rule conditions required to perform the relevant action.

### Eligible Proposer

A standing-qualified member allowed by the active rule version to submit a proposal.

### Eligible Voter

A standing-qualified member allowed by the active rule version to cast a vote on a specific ballot.

### Actor

The authenticated person or system principal performing an action.

### Officer

A member or administrator granted a defined institutional role that may perform governance control actions only where rules permit.

---

## 4. Governance matter terms

### Proposal

A formal governance matter submitted for institutional processing.

### Proposal Type

The classification of a proposal used to determine applicable rules, workflow, thresholds, and ratification requirements.

### Sponsor

The member or members formally attached to the proposal as its submitting party.

### Proposal State

The canonical lifecycle status of a proposal.

### Deliberation

The bounded process of structured discussion associated with a proposal; informative unless rules explicitly assign it institutional effect.

### Review

A controlled pre-ballot examination of a proposal for completeness, validity, and readiness under rules.

---

## 5. Proposal state vocabulary

For the first slice, proposal states are frozen as:

1. **draft** — not yet submitted; not institutionally pending
2. **submitted** — formally entered into governance processing
3. **in_review** — undergoing controlled review for readiness
4. **ready_for_ballot** — cleared for ballot creation/opening
5. **on_ballot** — actively under vote
6. **closed** — voting window ended; outcome not yet certified
7. **certified** — result formally confirmed as valid under rules
8. **ratified** — approved by any additional ratification step required by rule
9. **published** — outcome officially promulgated through publication
10. **superseded** — replaced by a later canonical record or act

**Rule:** no alternate proposal state names are canonical for the first slice.

---

## 6. Ballot and decision terms

### Ballot

The formal voting instrument associated with one proposal under one rule version.

### Ballot State

The canonical lifecycle status of a ballot.

### Vote

A validly cast ballot response by an eligible voter during an open ballot window.

### Tally

The counted aggregation of valid votes after ballot closure.

### Outcome

The computed result of a ballot under the applicable rule version.

### Quorum

The minimum participation condition required for the ballot to be valid.

### Threshold

The decision rule that determines passage, rejection, or other result after quorum and tally are evaluated.

### Rule Version

The specific frozen version of governance rules used to determine eligibility, quorum, threshold, certification, ratification, and publication behavior for the ballot and resulting act.

---

## 7. Ballot state vocabulary

For the first slice, ballot states are frozen as:

1. **prepared** — ballot exists but is not yet open
2. **open** — votes may be validly cast
3. **closed** — voting period ended; no further votes may be cast
4. **tallied** — valid votes counted and outcome computed
5. **certified** — ballot result formally confirmed as valid

**Rule:** ballot state and proposal state are distinct; they must not be conflated.

---

## 8. Legitimacy and control terms

### Certification

The formal confirmation that the computed result is valid under the applicable rule version, eligibility basis, quorum basis, threshold basis, and procedural controls.

### Ratification

A distinct post-certification institutional approval step required only when the active rule version says it is required.

### Publication

The formal act that makes a certified or ratified result an officially published institutional record.

### Publication Event

The auditable event by which publication occurs.

### Effective Outcome

The outcome that becomes institutionally operative after all required controls, including certification and ratification if applicable, are complete.

### Exception

A rule-recognized condition that alters normal processing and must be explicitly modeled rather than handled informally.

---

## 9. Record and history terms

### Gazette Entry

The official publication record representing the promulgated result of a completed governance matter.

### Record Chain

The linked historical sequence connecting proposal, ballot, tally, certification, ratification if applicable, publication, and any superseding record.

### Immutable Record

A canonical record that cannot be edited in place after finalization.

### Supersession

The replacement of one canonical record by a later canonical record while preserving the historical link between them.

### Superseding Record

The later canonical record that replaces an earlier one.

### Archived

Retained as part of institutional history without being the currently operative record.

---

## 10. Audit and provenance terms

### Audit Event

An immutable record of who did what, to what, when, and in what system context.

### Provenance

The complete basis on which a consequential governance state or outcome is justified.

### Rule Basis

The specific rule version and relevant provisions used to justify an action or outcome.

### Eligibility Basis

The standing and other conditions used to determine that a proposer or voter was eligible.

### Decision Basis

The combined rule, tally, quorum, threshold, and control basis that justifies an outcome.

### Rationale

The human-readable justification attached to a controlled transition where required.

---

## 11. Finalization terms

### Finalized

A canonical record state after which in-place editing is prohibited.

### Draft

Pre-final, non-authoritative working state.

### Published Record

A finalized canonical record that has passed through a publication event.

### Deprecated

Allowed only for documentation or technical artifacts; **not** canonical for governance act lifecycle state.

---

## 12. Forbidden synonym drift

These terms are **not canonical** for the first slice and should be replaced as shown:

* “issue,” “item,” “thing,” “request” → **proposal**
* “person allowed to vote” → **eligible voter**
* “approved” → **certified** or **ratified** or **passed**, depending on exact meaning
* “live” → **open** for ballots, **published** for records
* “saved” → **submitted**, **prepared**, or **archived**, depending on exact meaning
* “official” by itself → specify **canonical**, **certified**, **ratified**, or **published**
* “status” by itself → specify **proposal state** or **ballot state**
* “history” by itself → specify **audit trail** or **record chain**

---

## 13. Minimal canonical outcome vocabulary

For the first slice, outcome terms are frozen as:

* **passed**
* **failed**
* **invalid_due_to_quorum**
* **voided** ⚠ keep only if the rule pack requires a distinct post hoc invalidation state

If **voided** is not required by the first rule pack, remove it before schema freeze.

---

## 14. Hard rules for use

1. A UI label may differ from a canonical term only if it maps one-to-one to the canonical term.
2. No developer, designer, or document may invent alternate lifecycle names for frozen states.
3. Certification, ratification, and publication are distinct acts and must never be collapsed into one generic “approval” concept.
4. Deliberation may accompany a proposal but does not itself change official outcome state unless an explicit rule says so.
5. Finalized canonical records are corrected by **supersession**, never by silent overwrite.

---

## 15. Freeze decision

This is the **minimum canonical vocabulary** for the first governance slice.
All subsequent rule modeling, schemas, APIs, docs, and workflows should use these terms exactly unless and until a formal vocabulary revision is issued.
