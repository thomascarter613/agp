# Ardtire Platform Fat v1 — Surface × Artifact Authority Map

Status: FROZEN baseline for fat v1 authority design

Derived under the execution protocol in the uploaded prompt. fileciteturn0file0

## 1. Scope

This authority map covers the current fat v1 baseline for the Ardtire Society digital governance platform:
- membership standing and governance eligibility
- proposal intake and governed progression
- controlled review and deliberation
- ballot creation, voting, tally, and outcome determination
- certification and ratification where required
- official publication, immutable record history, and supersession
- supporting identity, administration, content, search, and audit surfaces

## 2. Authority verbs

- **Create**: originate the first authoritative record for an artifact class.
- **Update / Transition**: change canonical state under rules.
- **Validate**: confirm readiness, eligibility, correctness, or procedural completeness without by itself making the artifact final.
- **Certify**: formally confirm validity of a computed or completed governance result.
- **Ratify**: perform a distinct post-certification approval step when required by rule.
- **Publish**: perform the official publication event that makes an act publicly operative as a published institutional record.
- **Mirror**: display or index a record whose authority comes from another surface.
- **Archive / Supersede**: preserve historical records or replace an operative record through linked successor records rather than in-place overwrite.

## 3. Surface inventory

### GC — Canonical Governance Core
Canonical authority for governance state, governance records, rule versions once adopted, membership standing, proposals, ballots, votes, tallies, certification, ratification, publication records, supersession, and governance audit history.

### ID — Identity Provider
Canonical authority for credentials, sessions, authentication events, and base identity claims. Not authoritative for governance legitimacy, standing, or outcomes.

### MP — Member Portal
Member-facing intake and read surface. May initiate requests and collect inputs, but it is not authoritative for governance records.

### CH — Chamber / Participation Surface
Canonical authority only for deliberation artifacts inside the participation bounded context. Never authoritative for official governance outcomes.

### AD — Admin Console
Controlled operator surface for review, certification, ratification, publication, and administrative governance actions. It acts through GC and has no bypass authority outside GC.

### DW — Drafting & Archive Workspace
Draft-authoring and historical-reading surface for governing texts and institutional drafts. Drafts may originate here, but adopted official versions become canonical only through GC.

### GZ — Gazette Surface
Official public rendering surface for published governance records. It mirrors publication authority originating in GC.

### PS — Public Site
General public presentation surface. It mirrors published governance records and editorial content but does not authoritatively mutate governance state.

### CMS — Content Management Surface
Canonical authority for editorial, informational, and explanatory non-governance content only. Mirror-only for governance records.

### SR — Search & Read Models
Derived indexes and read-optimized projections. Never canonical. Fully rebuildable from authoritative sources.

### OA — Ops / Audit Console
Read and operational monitoring surface. May expose audit and system state for operators, but it is not an authority surface for governance artifact mutation.

## 4. Global authority invariants

1. Official governance state exists in exactly one place: **GC**.
2. No public, member, deliberation, CMS, or search surface may overwrite governance records directly.
3. **ID** decides identity authenticity; **GC** decides governance legitimacy.
4. **CH** may be canonical for deliberation content while remaining non-authoritative for outcomes.
5. **CMS** may be canonical for editorial content while remaining non-authoritative for governance acts.
6. Published governance records are made official by **GC** publication events and rendered publicly by **GZ** and **PS**.
7. Finalized canonical governance records are corrected only by **supersession in GC**, never by silent overwrite in any surface.

## 5. Artifact-class authority map

## A. Identity, membership, and rule artifacts

### 1. User Identity Account
- **Canonical create / update / archive:** ID
- **Validate:** ID for credential and authentication integrity; GC validates linkage to local member identity where needed
- **Mirror:** MP, AD, OA
- **Not authoritative:** CH, GZ, PS, CMS, SR for identity mutation

### 2. Authentication Session and Auth Event
- **Canonical create / update / close:** ID
- **Validate:** ID
- **Mirror:** OA, AD
- **Not authoritative:** GC for auth validity, though GC may consume claims and log local access decisions

### 3. Member Registry Record
- **Intake surface:** MP or AD
- **Canonical create / update / archive:** GC
- **Validate:** AD through GC-controlled workflow
- **Mirror:** MP, AD, SR; PS only for explicitly public fields
- **Not authoritative:** ID, CH, GZ, CMS for governance identity status

### 4. Membership Standing Record
- **Canonical create / update / transition:** GC
- **Validate:** GC rule checks plus authorized officer action through AD
- **Mirror:** MP, AD, SR
- **Not authoritative:** ID, CH, GZ, PS, CMS

### 5. Governance Role Assignment
- **Canonical create / update / remove:** GC
- **Validate:** AD through GC workflow
- **Mirror:** ID may receive mirrored claims for token issuance; MP and AD may display effective roles
- **Rule:** token claims from ID are derivative; authoritative governance role state remains in GC

### 6. Rule Version / Governing Instrument Version
- **Draft create / edit:** DW
- **Canonical adoption / version freeze / supersession:** GC
- **Validate:** AD + DW workflow through GC-controlled approval path
- **Publish:** GC records official adoption/publication; GZ and PS render; CMS may mirror explanatory material only
- **Archive:** GC with DW and GZ showing history
- **Rule:** drafts in DW are non-canonical until adopted into GC

## B. Governance matter artifacts

### 7. Proposal
- **Draft intake / edit:** MP
- **Canonical create / update / state transition:** GC
- **Validate / review readiness:** AD through GC workflow
- **Mirror:** MP, AD, CH; GZ and PS only after publication-relevant events
- **Archive / supersede:** GC

### 8. Proposal Supporting Document
- **Upload / attach intake:** MP or AD
- **Canonical metadata, linkage, classification, and version authority:** GC
- **Binary storage:** implementation detail; does not own authority
- **Mirror:** MP, AD, CH; PS only if explicitly public
- **Archive / supersede:** GC

### 9. Review Disposition / Readiness Decision
- **Create:** AD through GC
- **Canonical state:** GC
- **Validate:** GC enforces completeness prerequisites and allowed transitions
- **Mirror:** MP, AD, optionally CH if exposure is intended
- **Archive:** GC

## C. Deliberation artifacts

### 10. Deliberation Thread
- **Canonical create / update / moderation state:** CH
- **Validate:** CH moderation rules; GC validates linkage to the proposal identifier, not the substance of discussion
- **Mirror:** MP, PS, SR where policy allows
- **Archive:** CH; GC retains reference only where required for record linkage
- **Rule:** deliberation thread state never changes proposal outcome state by itself

### 11. Deliberation Comment / Amendment Suggestion
- **Canonical create / edit / moderation state:** CH
- **Validate:** CH moderation rules and local participation policy
- **Mirror:** MP or PS where policy allows; SR may index
- **Archive:** CH
- **Rule:** amendment suggestion becomes governance-relevant only if formally transformed into a GC-governed artifact

## D. Balloting and decision artifacts

### 12. Ballot
- **Prepare / open / close:** AD acting through GC
- **Canonical create / state transition:** GC
- **Validate:** GC checks proposal readiness, rule version, timing, and transition legality
- **Mirror:** MP, CH, AD, SR
- **Archive:** GC

### 13. Eligibility Determination / Eligibility Snapshot
- **Canonical create:** GC
- **Validate:** GC using membership standing, role data, rule version, and ballot scope; AD may review exceptions where explicitly modeled
- **Mirror:** AD and MP only as policy allows
- **Archive:** GC
- **Rule:** ID claims alone never determine ballot eligibility

### 14. Vote
- **Cast intake:** MP or CH, depending voting UI placement
- **Canonical record / acceptance / rejection:** GC
- **Validate:** GC checks open ballot, eligible voter status, ballot constraints, timing, and single-vote rules
- **Mirror:** MP may show voter receipt/status; AD and OA may view aggregates or restricted audit data per policy
- **Archive:** GC
- **Rule:** no non-GC surface may persist the authoritative vote record

### 15. Tally / Computed Outcome
- **Canonical compute / store:** GC
- **Validate:** GC deterministic rule evaluation; AD may inspect but not recalculate outside authorized process
- **Mirror:** AD immediately; MP, CH, GZ, and PS only according to certification/publication state
- **Archive:** GC

## E. Formal control artifacts

### 16. Certification Record
- **Initiate certification action:** AD
- **Canonical certification record:** GC
- **Validate:** GC confirms required tally, rule basis, eligibility basis, and procedural completeness
- **Mirror:** AD, MP, GZ, PS, SR after exposure rules allow
- **Archive:** GC

### 17. Ratification Record
- **Initiate ratification action:** AD or designated ratifying actor surface, always through GC
- **Canonical ratification record:** GC
- **Validate:** GC confirms ratification requirement and authorized actor path under active rule version
- **Mirror:** AD, MP, GZ, PS, SR after exposure rules allow
- **Archive:** GC

### 18. Publication Record / Gazette Entry
- **Initiate publication:** AD through GC
- **Canonical publication event and record:** GC
- **Official public rendering:** GZ
- **Mirror:** PS, MP, CMS, SR
- **Archive / supersede:** GC, with GZ and PS rendering both operative and historical entries
- **Rule:** GZ renders official records; it does not create officiality independently of GC

## F. Integrity, history, and derived artifacts

### 19. Governance Audit Event
- **Canonical create:** GC for governance-domain actions
- **Validate:** automatic by GC mutation pipeline and controlled operator actions
- **Mirror:** OA, AD, SR
- **Archive:** GC
- **Rule:** governance audit events are immutable

### 20. Auth Audit Event
- **Canonical create:** ID for authentication-domain events
- **Mirror:** OA, AD
- **Rule:** auth audit events do not replace governance audit events; both are needed for full traceability

### 21. Deliberation Moderation Audit Event
- **Canonical create:** CH
- **Mirror:** OA, AD, SR where permitted
- **Rule:** canonical for participation moderation history only, not for governance outcome history

### 22. Supersession Record
- **Canonical create / link / close predecessor:** GC
- **Validate:** GC confirms successor-predecessor relation and effective replacement rules
- **Mirror:** GZ, PS, MP, AD, SR
- **Archive:** GC
- **Rule:** supersession is the only valid correction path for finalized governance records

### 23. Search Index / Read Model Projection
- **Create / update:** SR by derivation from GC, CH, ID, and CMS sources
- **Canonical authority:** none
- **Validate:** projection job integrity only
- **Mirror:** PS, MP, AD, OA as needed
- **Rule:** any conflict is resolved in favor of the source authority, never in favor of SR

### 24. Editorial / Explanatory Content Page
- **Canonical create / edit / publish:** CMS
- **Validate:** CMS editorial workflow
- **Mirror:** PS, MP
- **Not authoritative:** GC, GZ, or PS for editorial content source of truth
- **Rule:** editorial pages may explain governance acts but never constitute the canonical governance record

## 6. Condensed surface authority summary

### GC is authoritative for:
- member registry and standing
- governance role assignments
- adopted rule versions
- proposals and supporting-document metadata/linkage
- review decisions
- ballots, eligibility snapshots, votes, tallies, outcomes
- certification, ratification, publication, supersession
- governance audit history

### ID is authoritative for:
- credentials
- sessions
- authentication events
- base identity claims

### CH is authoritative for:
- deliberation threads
- deliberation comments / suggestions
- deliberation moderation history

### DW is authoritative for:
- draft governing texts before adoption
- historical browsing views of draft and published text sets

### CMS is authoritative for:
- editorial and explanatory content only

### GZ, PS, MP, SR, OA are authoritative for:
- no governance artifact class as a source of truth
- they render, initiate, inspect, index, or operate against authority held elsewhere

## 7. Hard boundary rules

1. A surface may initiate an action without owning authority over the resulting artifact.
2. If a published page conflicts with GC, GC wins.
3. If a token claim conflicts with GC standing or role state, GC wins.
4. If CH discussion implies a result not certified/published in GC, no official result exists.
5. If CMS prose describes a governance act differently from the Gazette entry, the Gazette entry and GC record govern.
6. No finalized governance artifact may be corrected in place on MP, AD, GZ, PS, CMS, SR, or OA.
7. Any future surface added to fat v1 must be mapped by artifact class before it is allowed to mutate or render governance state.