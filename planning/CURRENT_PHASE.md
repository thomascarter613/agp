# Current Phase — Pre-Code Foundation and Implementation Readiness

## Document Status

- **Status:** Canonical current-phase record
- **Phase ID:** PHASE-00
- **Phase Name:** Pre-Code Foundation and Implementation Readiness
- **Lifecycle State:** Active
- **Owner:** Project / repository source of truth
- **Purpose:** Define the current phase of the Ardtire Society Governance Platform, explain why this phase exists, identify its objectives, state what work belongs in it, define what does not belong in it, and make clear what must be true before the project can formally transition into implementation-first execution

---

## 1. Phase Summary

The Ardtire Society Governance Platform is currently in its **pre-code foundation phase**.

This phase exists to establish the repository, project memory, planning discipline, domain clarity, architectural direction, and implementation entry criteria before large-scale application code is allowed to define the project by accident.

The purpose of this phase is not to delay implementation indefinitely.  
The purpose is to ensure that implementation enters the repository under control.

This is the phase in which the project becomes explicit.

At the end of this phase, the repository should make it possible for a competent contributor to answer, from versioned materials rather than chat memory:

- what the platform is
- why it exists
- what the major system surfaces are
- what the core domain concepts are
- what is canonical
- what remains draft
- how work is planned
- what major decisions have already been made
- what boundaries implementation must respect
- what “ready to start coding” actually means

---

## 2. Why This Phase Exists

The Ardtire Society Governance Platform is not a trivial app and should not be treated like one.

It is a governance system with production intent. That means the project must eventually support authoritative institutional workflows, durable records, controlled publication, member-aware permissions, auditable actions, and architectural boundaries that remain meaningful under real use.

Projects of this type are damaged when implementation begins before the following are sufficiently clear:

- problem definition
- project purpose
- core domain vocabulary
- governance lifecycle concepts
- canonical vs draft distinctions
- system boundaries
- data ownership expectations
- planning structure
- decision authority
- implementation readiness criteria

Without this phase, the likely result is a repository that accumulates code before it accumulates clarity.

That would create at least five major risks:

1. **Architecture by accident**  
   The first code written would silently become the de facto design.

2. **Domain distortion**  
   Core governance concepts would be shaped by implementation convenience rather than institutional intent.

3. **Source-of-truth confusion**  
   External tools, content systems, or chat discussions could become accidental authorities.

4. **Planning collapse**  
   Work would proceed without a stable way to understand what is current, blocked, pending, or superseded.

5. **Rework inflation**  
   Early code would likely be rewritten once the product and domain become better defined.

This phase exists to avoid those failure modes.

---

## 3. Phase Intent

The intent of the current phase is to produce a repository that is ready for disciplined implementation.

More specifically, this phase is intended to:

- establish the repository as the durable project memory
- organize pre-code materials into a coherent information architecture
- define the project clearly enough that implementation can proceed without inventing the platform on the fly
- distinguish canonical documents from exploratory drafts
- normalize planning structures so current work is visible
- surface and record major architectural and domain decisions
- define the conditions under which implementation may begin in earnest
- prepare the future codebase to enter the repo in a controlled, traceable manner

This phase should therefore be understood as **foundation work**, not idle preliminaries.

---

## 4. Official Phase Name

**Pre-Code Foundation and Implementation Readiness**

Short-form references that may be used elsewhere:

- **Pre-Code Foundation**
- **Foundation Phase**
- **Implementation Readiness Phase**
- **PHASE-00**

Where ambiguity is possible, the full name should be preferred.

---

## 5. Current Phase State

The phase is currently **active**.

That means:

- this is the present governing phase for the project
- planning and prioritization should align with this phase
- work should be evaluated based on whether it advances phase objectives
- work that materially bypasses this phase should be treated as exceptional and justified explicitly

Unless superseded by a later current-phase document, this file remains authoritative regarding the present phase.

---

## 6. What “Current Phase” Means in Practice

The current phase is not merely a label. It is the active operating context for the repository.

It should shape how contributors answer questions such as:

- What kinds of changes are high value right now?
- What kinds of changes are premature?
- What should be considered complete for this stage?
- What must be documented before implementation accelerates?
- What decisions need to be made now versus later?
- What is the proper standard of rigor for current work?

In practical terms, the current phase tells the repo what “good progress” looks like today.

Right now, good progress is measured less by lines of code and more by the quality of project definition, planning visibility, architecture clarity, and implementation readiness.

---

## 7. Core Objectives of This Phase

The current phase has several core objectives.

### 7.1 Establish Repository Orientation

The repository must clearly explain:

- what the project is
- why it exists
- what phase it is in
- how it is organized
- how to navigate it
- how to distinguish authoritative material from working material

This includes creation and maintenance of foundational documents such as the README, project brief, planning records, and orientation materials.

---

### 7.2 Establish Durable Project Memory

The repository must become the durable location for project truth that should survive beyond any single chat session or ad hoc conversation.

This includes:

- project framing
- decisions
- assumptions
- planning state
- domain terminology
- architecture direction
- readiness criteria

Important project understanding must be moved out of ephemeral conversation and into maintained, versioned documents.

---

### 7.3 Establish Planning Discipline

The project must define and use a visible planning structure.

That structure should make clear:

- the current phase
- the current wave
- the current sprint
- the active slice
- near-term actions
- blockers
- pending decisions
- backlog
- change control

This phase is successful only if planning becomes explicit enough that a contributor can understand the project’s present motion without reconstructing it from chat history.

---

### 7.4 Define Canonical vs Draft Material

The project must make it possible to distinguish:

- what is authoritative now
- what is provisional
- what is exploratory
- what has been superseded
- what still needs review

Without this distinction, the repo cannot function as a reliable source of truth.

---

### 7.5 Clarify Product and Domain Scope

The project must define, at a useful level of precision:

- what the platform is
- what kinds of workflows it must support
- who its stakeholders are
- what the major institutional concepts are
- what key lifecycles exist
- where important boundaries lie

This does not require every technical detail to be settled, but it does require the core problem and domain model to stop being vague.

---

### 7.6 Clarify Architecture Direction

Before substantial code enters the repo, the project must define its intended architecture clearly enough that early implementation reinforces the right structure rather than weakening it.

This includes clarifying:

- major system surfaces
- canonical versus presentation responsibilities
- service and package boundaries
- identity and access direction
- publication and record responsibilities
- data ownership expectations
- infrastructure direction at a high level

---

### 7.7 Record Decisions Explicitly

Major technical, structural, and domain decisions must be documented in a way that can be reviewed and referenced later.

This includes decisions about:

- repository structure
- planning conventions
- architecture boundaries
- system roles and responsibilities
- implementation sequencing
- tooling choices where material
- nonfunctional standards

This phase should reduce the number of important things that are “known informally but undocumented.”

---

### 7.8 Define Implementation Entry Criteria

The project must explicitly state what must be true before implementation becomes a first-class activity.

This is one of the most important objectives of the phase.

The repo should not drift into coding simply because enough energy exists to begin writing files. It should begin implementation because the project has become sufficiently defined to justify it.

---

## 8. In-Scope Work for This Phase

The following categories of work belong in the current phase.

### 8.1 Repository Foundation Documents

Examples include:

- `README.md`
- project brief
- orientation and navigation docs
- canonical glossary and terminology work
- repo conventions
- source-of-truth guidance

---

### 8.2 Planning System Setup

Examples include:

- current phase
- current wave
- current sprint
- active slice
- next actions
- blockers and pending decisions
- implementation backlog
- change control log
- document completion tracking
- readiness tracking

---

### 8.3 Pre-Code SDLC Documentation

Examples include:

- vision and success definition
- scope framing
- stakeholder understanding
- domain model documentation
- process and workflow definitions
- information architecture
- architecture overviews
- integration planning
- security and privacy planning
- testing and quality planning
- delivery and operational readiness planning

---

### 8.4 Architecture and Decision Records

Examples include:

- ADR scaffolding
- accepted ADRs
- architectural principles
- system responsibility maps
- canonical boundary definitions
- implementation entry rules

---

### 8.5 Repo Structure and Information Architecture Work

Examples include:

- docs tree definition
- planning tree definition
- eventual application/package/infra tree proposals
- conventions for draft and canonical locations
- naming and folder structure normalization

---

### 8.6 Controlled Scaffolding Work

Certain implementation-adjacent tasks may belong in this phase when they directly support future readiness, such as:

- placeholder folder creation
- skeleton planning files
- manifest scaffolding
- non-opinionated automation that creates repo structure
- baseline repo hygiene files

This kind of scaffolding is acceptable when it serves clarity and future readiness rather than pretending implementation has begun.

---

## 9. Out-of-Scope Work for This Phase

The following kinds of work are not primary goals of the current phase and should generally not displace in-scope foundation work.

### 9.1 Uncontrolled Application Build-Out

This phase is not for racing into production application code without accepted architectural and planning structure.

Examples include:

- building major app surfaces without canonical boundaries
- inventing domain models directly in code before documenting them
- coding workflows that define business rules by implementation accident

---

### 9.2 Feature Sprawl

This phase is not for speculative feature expansion or building breadth before the platform’s essential model is stabilized.

---

### 9.3 Premature Optimization

This phase is not for deep technical optimization, scale tuning, or implementation-specific performance work unless needed to inform major architectural decisions.

---

### 9.4 Cosmetic-First Work

Branding, visual polish, and presentation detail are not the main priorities of this phase unless they are part of clear system-surface planning.

---

### 9.5 Tool-Driven Decision Drift

This phase is not for letting available tools determine the product shape.

The project should decide what system it is building first, then decide how tooling supports that system.

---

## 10. Primary Deliverables of This Phase

The phase should produce a coherent set of durable outputs.

These likely include, at minimum:

### 10.1 Foundational Orientation Deliverables

- `README.md`
- `docs/PROJECT_BRIEF.md`
- project overview / summary documents
- terminology and glossary foundations

### 10.2 Planning Deliverables

- `planning/CURRENT_PHASE.md`
- `planning/CURRENT_WAVE.md`
- `planning/CURRENT_SPRINT.md`
- `planning/ACTIVE_SLICE.md`
- `planning/NEXT_10_ACTIONS.md`
- `planning/BLOCKERS_AND_DECISIONS_PENDING.md`
- `planning/IMPLEMENTATION_BACKLOG.md`
- `planning/CHANGE_CONTROL_LOG.md`
- `planning/DOC_COMPLETION_TRACKER.md`
- `planning/RELEASE_READINESS_TRACKER.md`

### 10.3 Product and Domain Deliverables

- platform overview
- scope framing
- user and stakeholder framing
- governance domain concepts
- lifecycle definitions
- canonical record definitions
- publication model definitions

### 10.4 Architecture Deliverables

- architecture overview
- major system surfaces
- system boundary definitions
- source-of-truth rules
- integration direction
- implementation entry architecture guidance

### 10.5 Decision Deliverables

- ADR framework
- accepted ADRs for already-settled matters
- outstanding decision records for unresolved topics

### 10.6 Readiness Deliverables

- implementation readiness criteria
- definition of ready for initial scaffolding
- definition of ready for first vertical slice
- guidance for how code should enter the repo

The exact document set may evolve, but the deliverable categories should remain stable.

---

## 11. What Success Looks Like for This Phase

The phase should be considered successful when the repository reaches a state where implementation can begin responsibly.

That requires more than “a lot of docs exist.”

Success means:

### 11.1 The Project Is Understandable

A new serious contributor can understand the project without depending on oral reconstruction.

### 11.2 The Project Is Navigable

The repository has a coherent structure and a visible reading path.

### 11.3 Planning Is Visible

The current phase, current work, pending decisions, and next actions are easy to locate.

### 11.4 Canonical Materials Are Distinguishable

A contributor can tell what is authoritative, what is draft, and what is superseded.

### 11.5 Core Boundaries Are Defined

The repo contains enough domain and architecture clarity to guide implementation.

### 11.6 Major Risks Are Surfaced

The project has documented its key ambiguities, unresolved decisions, and execution risks.

### 11.7 Implementation Entry Is Controlled

The team knows what conditions must be met before implementation becomes the main line of work.

---

## 12. Exit Criteria for This Phase

The project should not leave this phase casually.

A transition to the next phase should happen only when the following are substantially true.

### 12.1 Orientation Is Established

The repository clearly explains what it is, how to navigate it, and what phase it is in.

### 12.2 Planning Structure Is Operational

The project has active, maintained phase / wave / sprint / slice records and associated planning artifacts.

### 12.3 Core Project Briefing Exists

The platform’s purpose, problem statement, target outcomes, and stakeholder model are documented clearly enough to guide implementation.

### 12.4 Core Domain Vocabulary Exists

The project has defined the major concepts it needs to implement.

### 12.5 Major Architecture Direction Is Documented

The repository contains a meaningful architecture overview and system boundary guidance.

### 12.6 Canonical vs Draft Rules Are Clear

The repo can function as a source of truth because its materials are organized and statused clearly.

### 12.7 Major Early Decisions Are Recorded

Critical choices already made are documented and easy to find.

### 12.8 Implementation Readiness Criteria Exist

The repo explicitly defines what must be true before application scaffolding and vertical slices begin.

### 12.9 There Is a Controlled Entry Path for Code

The team has a documented plan for how implementation will begin, what comes first, and what boundaries it must respect.

When these conditions are materially satisfied, the project may transition into the next phase.

---

## 13. Transition Condition to the Next Phase

The next phase should begin when the project can credibly say:

> We know enough about the problem, the system, the boundaries, the planning structure, and the readiness conditions that code can now enter the repository as execution of a plan rather than discovery by accident.

Until that statement is true, this phase remains active.

---

## 14. Likely Next Phase

The likely next phase after this one is some form of:

**Implementation Bootstrap and Foundational Vertical Slices**

That phase would focus on:

- monorepo scaffolding
- package and application boundaries
- baseline tooling and CI
- auth and identity foundations
- initial contract and schema scaffolding
- first meaningful end-to-end vertical slices

This future phase should not be considered active until the exit criteria for the current phase are satisfied.

---

## 15. Phase-Level Prioritization Rules

When deciding what to work on during this phase, contributors should prefer work that does one or more of the following:

- reduces ambiguity
- clarifies core concepts
- improves navigability
- strengthens source-of-truth structure
- records important decisions
- advances implementation readiness
- prevents future rework
- makes planning more visible and operational

Contributors should deprioritize work that mainly:

- creates speculative code
- expands feature breadth without clarified scope
- introduces implementation choices without recorded rationale
- bypasses planning artifacts
- confuses draft exploration with adopted direction

---

## 16. Relationship to Waves, Sprints, and Active Slice

This document defines the **phase**, not the exact current task list.

That means:

- the **phase** defines the major stage of work
- the **wave** groups coherent bodies of work within the phase
- the **sprint** defines a shorter execution horizon
- the **active slice** identifies the exact present focal work

This file should remain relatively stable compared with the current wave, sprint, and active-slice files.

If day-to-day details change, those changes belong primarily in those lower-level planning records, not here.

---

## 17. Phase Governance Rules

The following rules apply while this phase is active.

### 17.1 The Repo Is the Durable Truth Layer

Important decisions and project understanding must be moved into versioned repository documents.

### 17.2 Chat Is Not Canonical by Default

Conversation may generate ideas, but repository documents determine the durable project record.

### 17.3 Documentation Quality Is Part of Engineering Quality

Because the project is in pre-code foundation, document rigor is not secondary work. It is core work.

### 17.4 Canonical Boundaries Must Be Preserved

The phase should continue strengthening distinctions between canonical records, drafts, discussion, and presentation layers.

### 17.5 Implementation Must Wait for Readiness, Not Impatience

The project should transition into implementation because it is ready, not because the team is tired of planning.

### 17.6 Not Everything Must Be Settled

The phase does not require omniscience. It requires enough clarity to begin responsibly. Open questions are acceptable when they are visible, bounded, and deliberately deferred.

---

## 18. Risks Specific to This Phase

Even the foundation phase has its own risks.

### 18.1 Documentation Bloat Without Decision Value

The project could produce large volumes of text without improving clarity or readiness.

### 18.2 Endless Planning Without Exit Discipline

The team could remain in planning mode without defining or honoring exit criteria.

### 18.3 Hidden Canonicality

Documents could exist without clear status, creating soft contradictions.

### 18.4 Premature Code Creep

Implementation could enter informally and start defining the system before readiness conditions are met.

### 18.5 Fragmented Planning

Different files could describe different current priorities with no authoritative planning stack.

The response to these risks is not less rigor. It is better structure, clearer statusing, and explicit phase governance.

---

## 19. Phase Review Questions

The following questions should be used periodically to assess whether the phase is progressing well:

- Can a new serious contributor understand the platform from the repo alone?
- Is the current work visible and coherent?
- Are canonical documents easy to identify?
- Are important decisions recorded?
- Are open questions visible rather than hidden?
- Has implementation readiness become clearer over time?
- Are we reducing future ambiguity or merely generating more text?
- Are we approaching the exit criteria, or drifting indefinitely?

If these questions cannot be answered positively, the phase requires correction before transition.

---

## 20. Practical Guidance for Contributors Right Now

While this phase is active, contributors should generally:

1. improve repo clarity before adding complexity  
2. record decisions rather than assuming them  
3. strengthen the planning stack  
4. clarify domain and architecture boundaries  
5. identify and resolve contradictions  
6. mark drafts clearly  
7. treat implementation-readiness work as real progress  
8. avoid introducing code that bypasses documented direction

The correct question in this phase is often not “What can I code right now?” but rather:

> “What must become clear, durable, and authoritative so the right code can enter next?”

---

## 21. Current Phase Declaration

The Ardtire Society Governance Platform is presently in:

# PHASE-00 — Pre-Code Foundation and Implementation Readiness

This is the governing project phase until it is explicitly superseded by a later canonical current-phase record.

No later planning layer should contradict this document without formally updating or replacing it.

---

## 22. Immediate Companion Documents

This document should be read together with, at minimum:

- `README.md`
- `docs/PROJECT_BRIEF.md`
- `planning/CURRENT_WAVE.md`
- `planning/CURRENT_SPRINT.md`
- `planning/ACTIVE_SLICE.md`
- `planning/NEXT_10_ACTIONS.md`
- architecture overview documents
- implementation readiness documents
- current ADR index or decision log

These documents together define what the project is and what it is doing now.

---

## 23. Short Phase Statement

This phase exists to make the project explicit before it becomes executable.

It is the stage in which the repository becomes clear enough, structured enough, and authoritative enough that implementation can begin without undermining the system it is supposed to build.