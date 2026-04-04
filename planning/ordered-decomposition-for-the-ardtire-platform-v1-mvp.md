# Ordered Decomposition for the Ardtire Platform v1 MVP

## 1. Sub-problem: Define the abstract problem without any Ardtire-specific context

**Question:** What must any serious digital civic governance platform establish before it can be considered a valid v1 MVP?

**Solution:**
A valid v1 MVP for a digital civic governance platform must first establish five abstract invariants.

First, it must distinguish **authoritative institutional state** from discussion, presentation, and administrative convenience. A governance platform is not merely a website with forms and votes; it is a system that determines what counts as a real institutional act, who may perform it, and how its outcome is preserved.

Second, it must define **governed processes**, not just screens. That means proposals, deliberation, voting, certification, ratification where applicable, publication, and archival treatment must exist as explicit institutional processes with known beginnings, endings, and decision points.

Third, it must preserve **decision legitimacy**. Every consequential outcome must be attributable to rules, eligibility, actors, timing, and approval path, so that the system can explain not only what happened, but why the outcome is valid.

Fourth, it must support **durable records**. A governance platform cannot rely on editable convenience data as its institutional memory. Finalized acts must be stable, historically intelligible, and correctable by supersession rather than silent alteration.

Fifth, it must be **operable as an institution**, not just demoable as software. Security, auditability, recoverability, and role/permission discipline are not optional polish; they are part of the minimum shape of the problem.

So the abstract class of task is: define and deliver a policy-bound institutional system of record whose workflows, authority, provenance, and records are explicit and durable.

---

## 2. Sub-problem: State the Ardtire-specific institutional purpose and the fat v1 MVP scope

**Question:** Given that abstract class, what is the Ardtire platform specifically for, and what must the latest fat v1 MVP include?

**Solution:**
For Ardtire, the platform exists to serve as the Society’s digital civic governance operating system. Its purpose is not merely member communication, content management, or online participation in the generic sense. Its purpose is to let the Society run real institutional processes in a way that is transparent, structured, reviewable, and authoritative.

The fat v1 MVP therefore must include, at minimum, the full institutional path for:

* membership standing relevant to participation,
* proposal creation and controlled progression,
* deliberation and structured participation,
* voting with eligibility and threshold logic,
* result calculation and certification,
* ratification where required by rule,
* official publication of outcomes,
* durable public and internal records of what occurred.

This means the v1 is “fat” because it must prove a whole governance loop, not a thin vertical slice of UI. It must be able to demonstrate that Ardtire can originate a matter, process it through governed stages, determine an outcome under rules, and preserve and publish that outcome as an institutional record.

The Ardtire-specific task is therefore: build the first complete, credible, rule-governed operating layer for Society membership governance and formal decision-making.

---

## 3. Sub-problem: Define the authority map and system surfaces

**Question:** Which parts of the system are authoritative, which are participatory, which are presentational, and how are they related?

**Solution:**
The platform must be divided by authority, not merely by technology.

There is first the **canonical governance authority layer**. This is the part of the system that determines official state: proposal status, ballot state, certification status, ratification state, eligibility decisions, official outcomes, and publication events. This layer is the institutional source of truth.

There is second the **participation and deliberation layer**. This supports discussion, proposals in social or procedural motion, deliberative interaction, and civic engagement. It is important, but it is not by itself authoritative. Participation data may inform governance, but participation interfaces do not automatically create official legal or institutional reality.

There is third the **publication and presentation layer**. This is where the public site, member portal views, notices, and official records are displayed. It mirrors or renders authoritative information for audiences, but it must not become the source of truth for governance state.

There is fourth the **identity and access-control layer**. This authenticates users and supplies identity claims, but institutional authority must still be determined by local governance rules, membership standing, and contextual eligibility.

There is fifth the **administrative operations layer**. This allows permitted officers or administrators to manage certain workflows, but administrative capability itself does not dissolve governance constraints.

For Ardtire, this means the platform must be designed so that public site, member portal, participation engine, admin tooling, and identity provider are all clearly bounded, while canonical governance state remains singular and protected from being overwritten by presentation or convenience layers.

---

## 4. Sub-problem: Define the canonical institutional vocabulary and bounded contexts

**Question:** What must the system mean consistently before documentation, architecture, and implementation can be disciplined?

**Solution:**
Before architecture can be correct, the platform needs a stable institutional language. Without this, policy, UI, database design, and implementation drift apart.

The key bounded contexts for Ardtire v1 are:

**Identity and Access.**
This context concerns authentication, sessions, roles, step-up authentication, and access claims. It does not itself decide the substantive legitimacy of governance outcomes.

**Membership and Standing.**
This context determines member class, status, good standing, suspension, restoration, and any other institutional attributes that affect eligibility to propose, deliberate, or vote.

**Governance Matters.**
This context covers proposals, amendments, motions or measures, their metadata, sponsors, current lifecycle state, and their relation to governing bodies and rules.

**Deliberation and Participation.**
This context covers discussion, commentary, structured debate, and participatory input. It may influence governance processing, but it is not authoritative by default.

**Balloting and Decisions.**
This context governs ballot opening and closing, voter eligibility snapshots or determinations, quorum and threshold evaluation, tallying, and decision result production.

**Ratification and Certification.**
This context governs formal institutional confirmation that an outcome is valid, complete, and ready to become official.

**Gazette / Official Publication.**
This context governs official notices, promulgation, publication records, and public-facing institutional visibility of completed acts.

**Audit and Record History.**
This context records who did what, when, to what, under what rule basis, and with what result.

The vocabulary inside these contexts must be canonical. For example, “draft,” “submitted,” “certified,” “ratified,” “published,” “superseded,” “member in good standing,” and “eligible voter” must each have exact meanings. The platform cannot tolerate casual synonym drift if it is to remain institutionally coherent.

---

## 5. Sub-problem: Define the minimum canonical workflows and state machines for the fat v1 MVP

**Question:** What explicit governed lifecycles must exist for the v1 to count as a real governance platform?

**Solution:**
The fat v1 MVP must implement explicit stateful workflows for the core institutional objects.

### Membership standing lifecycle

A person must be able to exist in membership-related states that matter to governance permissions. At minimum, the platform needs states such as applicant or pending, active member, suspended or restricted, resigned or inactive, and any standing marker required to determine participation rights. The point is not the exact labels alone; the point is that governance eligibility cannot float independently of membership state.

### Proposal lifecycle

A governance matter must move through explicit stages such as draft, submitted, under review, revised if applicable, accepted for scheduling, open for deliberation where applicable, ready for ballot, under vote, closed, result determined, certified, ratified where required, published, and archived or superseded. Not every proposal must use every state, but the state machine must exist and transitions must be rule-bound.

### Ballot lifecycle

A ballot must move through prepared, opened, active, closed, tally complete, and certified. The system must know when votes may be cast, when they may not, and what decision rules apply at close.

### Decision provenance lifecycle

At the point of outcome determination, the system must record the rule basis, the eligibility basis, the timing basis, the actor path, and the resulting status. An outcome that cannot explain its provenance is not sufficiently institutional.

### Publication lifecycle

An official act must move from internally complete to officially published through a distinct event of publication. Publication is not the same as storage and not the same as certification. The existence of an official publication event matters because that is what makes the act visible and legible as an institutional record.

### Supersession model

If a certified or published record later requires correction, it must not be silently edited in place. Instead, the system must support superseding entries or successor records that preserve the historical chain.

The result is that the v1 MVP is not a collection of forms. It is a minimal but real institutional state machine across membership, matters, ballots, outcomes, and publication.

---

## 6. Sub-problem: Define the enabling architecture, documentation discipline, and delivery shape required to build that v1 correctly

**Question:** What architecture and delivery approach are necessary once the institutional model is clear?

**Solution:**
Once the authority map, vocabulary, contexts, and workflows are defined, the implementation approach becomes disciplined.

### Architecture shape

Ardtire needs a canonical governance backend that owns official state transitions and rule evaluation. Identity should be centralized through a dedicated auth provider, but institutional permissions must still depend on governance-side standing and eligibility data. Participation and public presentation may live in separate surfaces or integrated applications, but they must consume or reflect canonical outcomes rather than invent them.

A credible architecture therefore includes:

* a canonical API or service layer for governance state,
* a persistent relational data model with explicit lifecycle and provenance fields,
* an audit subsystem capturing actor, action, object, timestamp, and basis,
* presentation surfaces that mirror authoritative outcomes,
* role and attribute-aware access enforcement,
* a publication mechanism for official records.

### Documentation discipline

Documentation must not be treated as narrative fluff. It must be part of the control system for the project. At minimum, the repo-backed documentation set must distinguish:

* canonical definitions,
* draft design material,
* deprecated or superseded decisions,
* implementation-facing specifications,
* operational runbooks,
* architectural decision records.

That documentation must preserve traceability from institutional concept to domain model to API and operational behavior.

### Delivery shape

The delivery approach must prove the platform through end-to-end institutional slices rather than disconnected technical milestones. A correct slice for Ardtire v1 is not “auth works” or “proposal form renders.” A correct slice is “eligible member creates proposal, proposal advances under rules, deliberation occurs, ballot opens, votes are cast, result is computed, decision is certified, publication happens, records are auditable.”

That delivery shape ensures the MVP proves institutional completeness, not just implementation progress.

---

## 7. Sub-problem: State the full task, now tractable

**Question:** Given the solved sub-problems above, what is the now-tractable full task for the latest fat v1 MVP of the Ardtire Society digital governance platform?

**Solution:**
The full task is now tractable because it can be stated precisely:

The latest fat v1 MVP of the Ardtire Society digital governance platform is the disciplined definition, documentation, architecture, implementation, and delivery of a policy-bound institutional system of record that allows the Society to conduct membership-governed civic processes end to end.

Concretely, that means producing a repo-backed, canonical documentation and architecture set; a bounded and authority-correct system design; an implementation whose core data model and services explicitly represent membership standing, governance matters, ballots, certification, ratification where required, official publication, audit history, and supersession; and a delivery plan that proves these capabilities through at least one complete end-to-end institutional workflow.

In finished form, the fat v1 MVP must make all of the following true at once:

* the authoritative governance state is singular and protected,
* participation and presentation are clearly separated from canonical authority,
* institutional terms and statuses are semantically stable,
* transitions are explicit and rule-governed,
* every consequential outcome is provenance-backed,
* finalized records are durable and corrected by supersession,
* documentation is governed and traceable,
* the system is operable, auditable, and recoverable,
* and the Society can actually use the platform to run real governance processes rather than merely preview them.

That is the full task, rendered tractable by decomposition: not “build some apps,” but define and deliver the first complete, credible institutional operating layer for Ardtire governance.
