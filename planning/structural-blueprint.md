# Ardtire Platform v1 MVP — Structural Blueprint

## 1. Thesis

* Fat v1 MVP = first complete institutional operating layer
* Canonical system of record, not generic civic software
* Definition, documentation, architecture, implementation, and delivery must cohere

## 2. Problem Class

* Institutional systems architecture and governance-domain definition
* Policy-bound, state-machine-centered, source-of-truth design
* Abstract solution precedes platform-specific design

## 3. Success Claim

* Real governance workflow runs end to end
* Outcomes are authoritative, auditable, publishable, recoverable
* Repo-backed artifacts are implementation-ready and operationally credible

## 4. Governing Disciplines

* Explicit authority mapping across system surfaces
* Strict bounded-context separation
* Canonical institutional vocabulary
* Documentation governed as a first-class asset
* Delivery proven through end-to-end institutional slices

## 5. Rejection Criteria

* No interface action treated as inherently authoritative
* No RBAC-only authorization model
* No public/CMS layer as canonical record
* No in-place editing of finalized records
* No postponement of provenance, supersession, audit, safeguards

## 6. Institutional Purpose

* Operate Ardtire Society membership governance digitally
* Govern proposals, deliberation, voting, certification, ratification, publication
* Preserve institutional transparency and durable records

## 7. Fat v1 MVP Scope

* Membership standing affecting governance rights
* Proposal lifecycle and controlled progression
* Deliberation / participation workflow
* Balloting with eligibility and thresholds
* Certification, ratification where required, publication, archival history

## 8. Authority Map

* Canonical governance authority layer owns official state
* Participation layer informs but does not authorize outcomes
* Publication layer mirrors authoritative records
* Identity layer authenticates but does not define institutional legitimacy
* Administrative layer operates within governance constraints

## 9. Bounded Contexts

* Identity and access
* Membership and standing
* Governance matters
* Deliberation and participation
* Balloting and decisions
* Certification and ratification
* Gazette / official publication
* Audit and record history

## 10. Canonical Vocabulary

* Stable entity definitions
* Stable lifecycle states
* Stable event names
* Stable eligibility terms
* Stable publication and supersession terms

## 11. Core State Machines

* Membership standing lifecycle
* Proposal lifecycle
* Ballot lifecycle
* Certification / ratification lifecycle
* Publication lifecycle
* Supersession chain lifecycle

## 12. Rule System

* Eligibility rules are explicit
* Quorum and threshold logic are versioned
* Outcome validity tied to rule version used
* Decision controls are modeled, not implied
* Exceptions and edge conditions are first-class

## 13. Provenance and Audit

* Every consequential outcome has rule basis
* Every decision has actor path
* Every transition has timestamp and rationale
* Every publication has publication event
* Every correction preserves historical chain

## 14. Records Model

* Finalized records are immutable
* Corrections occur by supersession
* Public records and internal records remain linked
* Draft, canonical, deprecated states are explicit
* Historical intelligibility is preserved

## 15. Architecture Shape

* Canonical governance backend/service
* Centralized identity provider with local authority checks
* Presentation surfaces consume canonical state
* Participatory surface remains bounded
* Relational persistence with lifecycle and provenance fields

## 16. Security and Access Control

* RBAC + ABAC / standing-aware authorization
* Step-up auth for sensitive actions
* Separation of operational privilege from governance legitimacy
* Least privilege across surfaces
* Audit coverage for all critical mutations

## 17. Documentation System

* Repo is canonical source of project truth
* Canonical, draft, deprecated statuses are enforced
* Traceability from concept to model to API to ops
* ADRs capture durable architectural choices
* Runbooks capture operational behavior

## 18. Delivery Method

* Institution-first canonical modeling
* End-to-end governance slice proving
* Each slice proves operability, accountability, recoverability
* Technical milestones subordinate to institutional proof
* Fat v1 judged by whole workflow completion

## 19. Reference End-to-End Slice

* Eligible member initiates proposal
* Proposal advances under explicit controls
* Deliberation occurs within bounded surface
* Ballot opens and closes under rules
* Result computed, certified, ratified if needed, published, archived

## 20. Operational Readiness

* Backup and recovery posture exists
* Audit retrieval is feasible
* Publication path is reliable
* Access control is enforceable in production
* System can be operated as an institution, not demoed as software

## 21. Final Claim

* Ardtire v1 MVP is tractable once authority, semantics, state, provenance, records, architecture, and delivery proof are fixed
* The answer must yield a complete, coherent, production-credible institutional blueprint
* The resulting platform must be usable for real governance, not representational governance
