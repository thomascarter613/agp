* Package management: pnpm workspaces
* Orchestration: Turborepo
* Package naming and structure:
    * @scope/package-name namespace
    * apps/       — deployable surfaces (web app, API, worker, etc.)
    * packages/   — shared internal libraries
    * tooling/ 
    * config/     — shared ESLint/TypeScript/Prettier configs
    * services/   — for backend apps

* TypeScript: project references
    * composite: true + project references in tsconfig.json
    * Shared base configs (tsconfig.base.json at root) with package-level extends 

* Linting and formatting
    * Biome
    * one linter config at root, shared via your tooling/ package, applied repo-wide.

* CI/CD: affected-only pipelines
    * On PR: run lint/test/build only for packages affected by the changeset (Turborepo's --filter or Nx's affected graph)
    * On merge to main: full build + deploy
    * Remote cache: share the Turborepo/Nx cache across CI runs so unchanged packages never rebuild
    * GitHub Actions for CI
    * cache the Turborepo build cache between runs

* Versioning and publishing 
    * Changesets If the monorepo publishes packages
    * write a changeset file per PR
    * Changesets GitHub Action handles version bumps and changelogs on merge. 
    * skip for private monorepo with no publishing
    * internal packages use workspace protocol ("@scope/pkg": "workspace:\*").

* Explicitly avoid
    * Hoisting everything to root node_modules (defeats isolation)
    * Putting business logic in apps/ (it belongs in packages/)
    * Circular dependencies between packages (hard rule — tooling should enforce it)
    * Running all tests on every PR regardless of what changed

---

## Layer 0: Repository Hygiene (day one, before any code)

These exist to make the repo legible to any collaborator — human or automated:

- **`README.md`** — project name, one-paragraph purpose, how to get it running locally, links to further docs. The rule: if someone clones this and reads nothing else, they should know what they're looking at.
- **`.gitignore`** — generated from gitignore.io or a template. Non-negotiable before first commit.
- **`LICENSE`** — even for private projects, establishes intent. MIT/Apache 2.0 for open, proprietary notice for closed.
- **`.editorconfig`** — tab size, line endings, charset. Ensures consistency before any linter is configured.

These four files are the universal first commit. No exceptions in any serious project.

---

## Layer 1: Contribution and Governance Docs

These establish *how the project works* as a system, not what it does:

- **`CONTRIBUTING.md`** — branching strategy, PR process, commit message convention (Conventional Commits is now consensus), how to run tests locally.
- **`CHANGELOG.md`** — starts empty or with a `## Unreleased` header. If using Changesets or semantic-release, this gets automated later. The practice of starting it on day one forces you to commit to a versioning philosophy early.
- **`CODE_OF_CONDUCT.md`** — standard for open source; optional for private. Anthropic/CNCF templates are common.
- **`SECURITY.md`** — where to report vulnerabilities. GitHub surfaces this automatically if present. Increasingly considered non-optional even for small projects.

---

## Layer 2: Tooling Configuration (the "contract" layer)

This is where the project's technical rules live. Consensus structure:

```
.github/
  ISSUE_TEMPLATE/
  PULL_REQUEST_TEMPLATE.md
  workflows/
    ci.yml          ← lint + test + build on PR
    release.yml     ← deploy on merge to main
```

At root level:
- **`package.json`** (or equivalent) — with `engines` field pinning Node version
- **`.nvmrc` / `.node-version`** — pins runtime version for local dev
- **`biome.json` / `eslint.config.js`** — linter config
- **`tsconfig.json`** — or `tsconfig.base.json` for monorepos
- **`turbo.json`** — if monorepo, task graph defined here before anything else
- **`.env.example`** — the canonical list of all required environment variables, with placeholder values and comments. `.env` is gitignored; `.env.example` is committed. This is one of the most consistently practiced conventions in the field.

---

## Layer 3: Architecture Decision Records (ADRs)

This is where the field has been converging over the last five or so years and is now close to consensus for serious projects:

```
docs/
  adr/
    0001-use-pnpm-workspaces.md
    0002-choose-turborepo-over-nx.md
    0003-postgresql-as-primary-datastore.md
```

The format is standardized (Michael Nygard's original template is canonical):

```markdown
# ADR-0001: Title

## Status
Accepted

## Context
What problem were we solving, what constraints existed.

## Decision
What we decided.

## Consequences
What becomes easier, what becomes harder.
```

The discipline is: **any decision that would be non-obvious or costly to reverse gets an ADR**. Stack choices, data model patterns, auth strategy, deployment model. The reason this is valuable is that it answers the question "why is it like this" six months later when you've forgotten.

---

## Layer 4: The Project Brief / Vision Document

Less universally practiced but increasingly standard in teams that take documentation seriously:

```
docs/
  PROJECT_BRIEF.md    ← or VISION.md, OVERVIEW.md
```

Contents: problem statement, target users, success criteria, explicit non-goals, high-level architecture diagram or description. This is the document that orients everything else. The consensus is it should be short — one or two pages — not a spec.

Some teams put this in the README directly. The separate-file pattern wins in monorepos where the README is necessarily surface-level.

---

## Layer 5: Local Development Contract

```
docker-compose.yml        ← or compose.yaml (newer canonical name)
Makefile / justfile       ← common command aliases
scripts/
  setup.sh                ← bootstrap script for fresh clone
  seed.sh                 ← populate dev database
```

The `Makefile` pattern is older but extremely persistent — `make dev`, `make test`, `make migrate` as the human-facing API regardless of what's underneath. `justfile` (the `just` tool) is the modern alternative gaining ground.

The consensus principle: **a developer should be able to go from `git clone` to running app in one command**, documented in the README. Everything in this layer serves that goal.

---

## The Ordering Question

If you had to sequence it, the consensus order is roughly:

1. `README` + `.gitignore` + `LICENSE` + `.editorconfig` — first commit
2. Tooling config (`package.json`, `tsconfig`, linter, formatter) — before any source code
3. `.env.example` — before any code that touches environment variables
4. CI workflow — before first feature branch
5. `CONTRIBUTING.md` + PR template — before any collaborator joins
6. ADRs — as decisions are made, retroactively for the first ones
7. `docker-compose.yml` / local dev setup — before the second developer joins (or immediately if you care about reproducibility)

---

# Documentation

write *selectively* and *strategically*

write the things that are:
- Hard to reverse
- Shared across team boundaries
- Likely to be questioned later
- Complex enough that even they will forget the reasoning

# Knowing What Not to Document

**Document the *why*, not the *what*.** 

**Document decisions, not plans.** 

**Document at the boundary.** Interfaces, contracts, APIs, schemas — anything another person or system depends on. Internal implementation details almost never need documentation; the code should be readable enough.

**Don't document what tests prove.** A well-named test suite is better documentation of behavior than a prose description of the same behavior.

---

---

# Repo changes thru Time

Moment 1
First commit  ·  Day 0–1 · Hygiene only, nothing runs yet
.
├── .editorconfig
├── .gitignore
├── LICENSE
└── README.md

The universally practiced first commit. Four files, no exceptions. The .gitignore prevents any accidental secrets or build artifacts from touching the repo. Nothing here says anything about the tech stack — that's intentional.

Moment 2
Tooling locked  ·  Day 2–5 · Stack declared, nothing works yet but the rules are set
.
├── .editorconfig
├── .env.example
├── .gitignore
├── .nvmrc
├── LICENSE
├── README.md
├── biome.json
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── turbo.json
└── .github/
    ├── PULL_REQUEST_TEMPLATE.md
    └── workflows/
        └── ci.yml

The tooling layer is committed before any source code. biome.json, tsconfig.base.json, and turbo.json are the three documents that will govern every file written after this. The .env.example is created the moment any environment variable is identified — before any code that uses it. The CI stub runs nothing useful yet but the pipeline exists.


Moment 3

Architecture committed  ·  Week 1–2 · Skeleton in place, all decisions documented, zero real code
.
├── .editorconfig
├── .env.example
├── .gitignore
├── .nvmrc
├── LICENSE
├── README.md
├── biome.json
├── compose.yaml
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── turbo.json
├── .github/
│   ├── CONTRIBUTING.md
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/
│       ├── ci.yml
│       └── release.yml
├── apps/
│   ├── api/                 (stub)
│   ├── web/                 (stub)
│   ├── worker/              (stub)
│   ├── admin/               (stub)
│   └── chamber/             (stub)
├── docs/
│   ├── adr/
│   │   ├── 0001-monorepo-structure.md
│   │   ├── 0002-database-choice.md
│   │   └── 0003-auth-strategy.md
│   ├── architecture/
│   │   ├── overview.md
│   │   └── data-model.md
│   └── PROJECT_BRIEF.md
├── infra/
│   └── docker/
│       ├── postgres/Dockerfile
│       └── redis/Dockerfile
├── packages/
│   ├── config-biome/        (stub)
│   ├── config-ts/           (stub)
│   ├── db/
│   │   └── schema.prisma     (no migrations yet)
│   ├── types/               (stub)
│   └── utils/               (stub)
└── scripts/
    ├── setup.sh
    └── seed.sh

This is the most distinctive moment for a principal-level engineer. The entire shape of the system exists before a single line of business logic is written. All app directories are stubs (package.json + tsconfig only). The db package has a schema file but no migrations yet. ADRs capture the three most consequential decisions: monorepo structure, database choice, auth strategy. The compose.yaml gives every dev a reproducible local environment.


Moment 4

First working slice  ·  Week 3–6 · One vertical path works end-to-end, real code exists
.
├── [root config files]      (unchanged)
├── .github/workflows/
│   ├── ci.yml               (now runs real tests)
│   └── release.yml
├── apps/
│   ├── api/
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── router.ts
│   │   │   └── routes/members.ts
│   │   └── src/__tests__/members.test.ts
│   ├── web/
│   │   └── src/             (one page, one route)
│   ├── worker/
│   │   └── src/             (one job handler)
│   ├── admin/               (still stub)
│   └── chamber/             (still stub)
├── docs/
│   ├── adr/
│   │   ├── 0001-0003-...    (existing)
│   │   ├── 0004-api-framework.md
│   │   └── 0005-job-queue-design.md
│   └── architecture/
│       └── openapi.yaml      (first draft, partial)
├── packages/
│   ├── db/
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   │   └── 0001_init/migration.sql
│   │   └── src/client.ts
│   ├── types/
│   │   └── src/             (generated + hand-written)
│   ├── utils/
│   │   └── src/             (first real utilities)
│   └── auth/                (new package)
│       └── src/             (OIDC client wrappers)
└── scripts/

The first slice landing is the most important moment in the project — it proves the architecture works. The db package now has real migrations. The api has one real router with tests. The types package has generated types from the schema. The web app can render one authenticated page. The worker can process one job. Nothing is complete but every layer is real.


Moment 5

Core domain complete  ·  Month 2–4 · All packages real, test suites forming, migrations accumulating
.
├── [root config files]
├── CHANGELOG.md              (entries accumulating)
├── .github/
│   ├── CONTRIBUTING.md
│   ├── SECURITY.md
│   └── workflows/
│       ├── ci.yml
│       ├── release.yml
│       └── dependency-review.yml
├── apps/
│   ├── api/                 (feature-complete domains)
│   ├── web/                 (core flows working)
│   ├── worker/              (multiple job types)
│   ├── admin/               (first real screens)
│   └── chamber/             (first real screens)
├── docs/
│   ├── adr/
│   │   └── 0001–0011-...    (decisions accumulating)
│   ├── architecture/
│   │   ├── overview.md
│   │   ├── data-model.md
│   │   ├── openapi.yaml      (generated)
│   │   ├── permissions-matrix.md
│   │   └── sequence-diagrams/
│   └── guides/
│       ├── local-dev.md
│       └── adding-a-migration.md
├── infra/
│   ├── docker/
│   └── fly/                 (first deploy configs)
├── packages/
│   ├── config-biome/
│   ├── config-ts/
│   ├── db/
│   │   ├── migrations/       (0001–0009 present)
│   │   ├── src/
│   │   └── seed/             (separated from scripts/)
│   ├── types/
│   ├── utils/
│   ├── auth/
│   ├── ui/                  (new — shared components)
│   ├── email/               (new — transactional templates)
│   └── validation/          (new — shared Zod schemas)
└── scripts/

The repo has meaningful weight now. Every package has real code. The migration history is a truthful record of how the schema evolved. Test coverage is intentional but not complete — the focus is on domain logic and integration tests, not 100% line coverage. The OpenAPI spec is now generated from the code rather than hand-written. A second developer could reasonably be onboarded.


Moment 6
Pre-production  ·  Month 5–8 · Feature-complete, operational readiness in focus
.
├── [root config files]
├── CHANGELOG.md
├── .github/
│   └── workflows/
│       ├── ci.yml
│       ├── release.yml
│       ├── deploy-staging.yml
│       ├── deploy-production.yml
│       ├── dependency-review.yml
│       └── security-scan.yml
├── apps/                    (all feature-complete)
├── docs/
│   ├── adr/                 (0001–0018)
│   ├── architecture/
│   ├── guides/
│   ├── runbooks/
│   │   ├── database-failover.md
│   │   ├── worker-queue-stuck.md
│   │   ├── auth-service-down.md
│   │   └── rollback-procedure.md
│   └── decisions/           (lightweight RFC records)
├── e2e/                     (new top-level)
│   ├── playwright.config.ts
│   └── tests/
│       ├── auth.spec.ts
│       ├── member-journey.spec.ts
│       └── governance-flow.spec.ts
├── infra/
│   ├── docker/
│   ├── fly/
│   │   ├── api.fly.toml
│   │   ├── worker.fly.toml
│   │   └── web.fly.toml
│   └── monitoring/
│       ├── alerts.yaml
│       └── dashboards/
├── packages/                (all mature)
└── scripts/
    ├── setup.sh
    ├── backup-db.sh
    └── health-check.sh

The shift from building features to making the system operable is visible in the repo. The infra/ and docs/ directories grow disproportionately at this stage. Runbooks exist because something already broke in staging. E2E tests are now a separate concern from unit tests. The .github/workflows directory has specialized pipelines for different deployment targets. The CHANGELOG is actively maintained.

Moment 7

Production stable  ·  Month 8+ · System is live, repo reflects operational reality
.
├── [root config files]
├── CHANGELOG.md             (full history)
├── .github/                 (mature pipelines)
├── apps/                    (stable, incremental)
├── benchmarks/              (new top-level)
│   ├── api-load/
│   └── db-query/
├── docs/
│   ├── adr/                 (0001–0027)
│   ├── architecture/
│   ├── guides/
│   ├── runbooks/
│   ├── postmortems/
│   │   ├── 2025-03-worker-deadlock.md
│   │   └── 2025-06-auth-regression.md
│   └── site/                (Docusaurus source)
├── e2e/                     (comprehensive)
├── infra/
│   ├── docker/
│   ├── fly/
│   └── monitoring/          (tuned to real traffic)
├── packages/
│   ├── db/
│   │   └── migrations/       (0001–0031)
│   ├── [all other packages] (stable APIs)
└── scripts/
    ├── setup.sh
    ├── backup-db.sh
    ├── health-check.sh
    └── rotate-secrets.sh

The repo at this stage tells the full history of the system. Incident postmortems live alongside runbooks. The docs site source is in the repo. Performance benchmarks are tracked. The ADR count reflects every significant decision that was made. The migration history is a faithful record of how the data model evolved under real conditions. At this point the repo is the most honest documentation of the system that exists.

A few things worth noting across those seven moments:

**The shape of growth is non-linear.** The jump from Moment 2 to Moment 3 (tooling → architecture) often produces more files than Moment 3 to Moment 4 (architecture → first slice), because stub files and documentation accumulate fast. Then actual source code grows steadily. Then `infra/` and `docs/` spike again at Moment 6.

**The `docs/` and `infra/` directories are the honest tell.** A junior engineer's repo at Moment 6 looks like Moment 4 — full of source code, thin on everything else. A senior engineer's repo at Moment 6 has runbooks that exist because something already broke, ADRs that reflect decisions that were actually hard, and monitoring configs that were tuned against real traffic.

**Migrations are the repo's memory.** By Moment 7, the `db/migrations/` folder is an archaeological record of every time the data model met reality and had to change. The number and names of those migrations tell you more about the project's history than any document.

**Where your Ardtire repo fits.** You're essentially at a compressed Moment 4–5 — real code across all layers, a serious docs set, the architecture committed before the code. The main gap relative to the Moment 5–6 picture is the `runbooks/` and `e2e/` directories, which you'd naturally reach as the system runs under real conditions.


---


Pre-code — Week 1–2
Architecture decided, nothing running. Every doc here was written before a single import statement.
docs/ tree
docs/
├── PROJECT_BRIEF.md
├── adr/
│   ├── 0001-monorepo-and-tooling.md
│   ├── 0002-database-and-orm.md
│   └── 0003-auth-architecture.md
└── architecture/
    ├── overview.md
    └── data-model.md

what each file actually is

PROJECT_BRIEF.md — Problem statement, target users, explicit non-goals, success criteria. One page. Written to force the engineer to answer 'what does done mean'.

0001 – monorepo and tooling — Why pnpm over npm/yarn. Why Turborepo over Nx. Why Biome. Decisions that would be expensive to reverse.

0002 – database and orm — Why PostgreSQL. Why Prisma over Drizzle or raw SQL. Captures tradeoffs that will be forgotten in six months.

0003 – auth architecture — OIDC vs sessions. Token storage strategy. The single decision with the most downstream consequences.

architecture/overview.md — A diagram-in-prose of how the five apps relate. What talks to what, what owns what data. Not an implementation spec.

architecture/data-model.md — Entity map and relationship narrative. Precedes the Prisma schema — writing it first forces conceptual clarity before syntax.


First working slice — Week 3–6
One vertical path works end-to-end. Docs reflect decisions that only became visible once code existed.
docs/ tree
docs/
├── PROJECT_BRIEF.md
├── adr/
│   ├── 0001–0003  (existing)
│   ├── 0004-api-framework-choice.md
│   ├── 0005-job-queue-design.md
│   └── 0006-error-handling-strategy.md
├── architecture/
│   ├── overview.md
│   ├── data-model.md
│   └── openapi.yaml  (first draft, partial)
└── guides/
    └── local-dev.md

what each file actually is

0004 – api framework choice — Why Hono over Express/Fastify for this use case. Written after the first route worked, not before — the decision became real once code existed.

0005 – job queue design — Push vs pull. At-least-once vs exactly-once. Which jobs need retries and which need idempotency. Discovered by building the first job handler.

0006 – error handling strategy — A principal-level concern that juniors skip. How errors propagate from DB → service → API → client. Consistent error shape across the stack.

openapi.yaml (partial) — First draft covering the one working slice. Hand-written at this stage. Will be generated later. Exists now because it forces contract thinking before the happy-path hardens.

guides/local-dev.md — Written the moment setup was non-trivial. The rule: if you had to think for more than 30 seconds about how to do something, write it down.




Core domain complete — Month 2–4
All packages have real code. Developer experience docs written because a second person joined (or because the author forgot something).
docs/ tree
docs/
├── PROJECT_BRIEF.md
├── adr/
│   ├── 0001–0006  (existing)
│   ├── 0007-caching-strategy.md
│   ├── 0008-file-storage.md
│   ├── 0009-email-delivery.md
│   └── 0010-rate-limiting.md
├── architecture/
│   ├── overview.md
│   ├── data-model.md  (updated)
│   ├── openapi.yaml   (generated, complete)
│   ├── permissions-matrix.md
│   └── sequences/
│       ├── auth-flow.md
│       └── governance-submission.md
├── guides/
│   ├── local-dev.md
│   ├── adding-a-migration.md
│   ├── adding-a-job-type.md
│   └── testing-strategy.md
└── decisions/
    └── 001-governance-engine-boundary.md
what each file actually is
0007–0010 ADRs — Third-party integration decisions. Each one documents the vendor shortlist, the selection criteria, and what would cause a future switch. Written at decision time, not retroactively.
permissions-matrix.md — The full subject × action × condition table. For complex permission models this is the single most important document in the repo — the code implements it, this defines it.
architecture/sequences/ — Narrative walk-throughs of the two most complex flows. Not UML — prose with numbered steps. Written because the code became hard to reason about in isolation.
guides/adding-a-migration.md — Exists because migrations have side effects and the second migration nearly caused a data loss. The near-miss prompted the doc.
guides/testing-strategy.md — Not 'how to run tests' — the philosophy. What gets unit tested vs integration tested vs not tested. Forces explicit decisions about coverage tradeoffs.
decisions/001-governance-engine-boundary.md — A lightweight RFC record — heavier than an ADR but lighter than a formal RFC. Captures a cross-cutting architectural constraint that affects multiple packages.


Pre-production — Month 5–8
Feature-complete. The docs shift from 'how we built it' to 'how we operate it'. Runbooks exist because something already broke in staging.
docs/ tree
docs/
├── PROJECT_BRIEF.md
├── adr/
│   └── 0001–0018  (decisions accumulating)
├── architecture/
│   ├── overview.md  (updated twice)
│   ├── data-model.md
│   ├── openapi.yaml
│   ├── permissions-matrix.md
│   ├── sequences/
│   └── diagrams/
│       ├── system-context.svg
│       └── deployment-topology.svg
├── guides/
│   ├── local-dev.md
│   ├── adding-a-migration.md
│   ├── adding-a-job-type.md
│   ├── testing-strategy.md
│   ├── environment-setup.md
│   └── feature-flags.md
├── runbooks/
│   ├── README.md  (index + severity guide)
│   ├── database-failover.md
│   ├── worker-queue-stuck.md
│   ├── auth-service-degraded.md
│   ├── high-error-rate-api.md
│   └── rollback-procedure.md
├── decisions/
│   ├── 001-governance-engine-boundary.md
│   └── 002-caching-invalidation-model.md
└── slos/
    ├── api-latency.md
    └── worker-throughput.md
what each file actually is
runbooks/README.md — Index of all runbooks with severity classification and on-call escalation path. Written before the runbooks so the structure is intentional, not accumulated.
runbooks/ (the files) — Each runbook follows the same template: symptoms → immediate mitigation → root cause investigation → resolution → prevention. Written by whoever debugged the incident.
architecture/diagrams/ — C4-style context and deployment diagrams. Added late because they require a stable system to accurately represent. Earlier versions would have been wrong.
guides/feature-flags.md — Documents the flag lifecycle — creation, rollout, cleanup. Exists because stale flags accumulate silently and become load-bearing.
slos/ — Service level objectives defined before production. Not SLAs — internal agreements about acceptable behavior. The baseline against which alerts are calibrated.
decisions/002-caching-invalidation — A second RFC record. These exist for decisions too complex for an ADR — involving multiple stakeholders, multiple options, explicit tradeoff analysis.



Production stable — Month 8+
The system is live. The docs are now a record of what actually happened, not just what was planned.
docs/ tree
docs/
├── PROJECT_BRIEF.md  (updated: v2)
├── adr/
│   └── 0001–0027  (full decision history)
├── architecture/
│   ├── overview.md  (v3 — reflects reality)
│   ├── data-model.md
│   ├── openapi.yaml
│   ├── permissions-matrix.md
│   ├── sequences/
│   ├── diagrams/
│   └── evolution/
│       ├── schema-changelog.md
│       └── api-breaking-changes.md
├── guides/
│   ├── [all existing guides]
│   ├── performance-profiling.md
│   └── security-checklist.md
├── runbooks/
│   └── [existing + 3 new from incidents]
├── postmortems/
│   ├── README.md  (format + index)
│   ├── 2025-03-worker-deadlock.md
│   └── 2025-06-auth-regression.md
├── decisions/
│   └── 001–004  (two more added)
├── slos/
│   └── [tuned against real traffic]
└── site/
    ├── docusaurus.config.ts
    ├── docs/  (public-facing subset)
    └── blog/  (engineering notes)
what each file actually is
postmortems/ — Blameless post-incident analysis. Template: timeline → contributing factors → impact → action items. The action items are linked to tickets. These are the most honest documents in the repo.
postmortems/README.md — The format guide and index. Principal engineers treat postmortem quality as seriously as code quality — the discipline compounds over time.
architecture/evolution/ — Two new files capturing how the system diverged from its original design under real conditions. Honest documentation of drift — what changed and why it was acceptable.
PROJECT_BRIEF.md v2 — Updated to reflect what the system actually became versus what was originally envisioned. Non-goals that became goals. Goals that were deprioritized. Rare to see this maintained honestly.
guides/security-checklist.md — A pre-deploy checklist written after a near-miss with a misconfigured CORS policy. Operational experience crystallized into a repeatable process.
docs/site/ — The Docusaurus source for the public-facing documentation site. Added late because public docs require a stable API surface. Internal docs lived here first; only a curated subset is public.




A few patterns worth drawing out across those five moments:

**The docs/ directory has three distinct phases.** Early docs are about *decisions* — capturing the why before it evaporates. Mid-project docs are about *development experience* — written by whoever got stuck. Late docs are about *operations* — written by whoever debugged something at an inconvenient hour. A principal engineer's repo shows all three layers clearly; a junior engineer's repo usually only has the middle one.

**The ADR count is a diagnostic.** A project with 27 ADRs made 27 decisions someone considered worth recording. A project with 3 ADRs either had a very simple architecture or had a culture of not writing things down. For a 92/100 complexity system, somewhere between 20 and 35 ADRs by production is realistic and healthy.

**The `postmortems/` directory is the most honest writing in the repo.** Everything else has an element of presenting the system as it was intended. Postmortems record what actually happened. Engineers who write good postmortems — blameless, precise, with honest timelines — tend to have noticeably better systems over time because the learning compounds.

**The `PROJECT_BRIEF.md` getting a v2 is rare and valuable.** Most project briefs are written once and then silently abandoned as the system diverges from the original vision. The principal engineer who updates it to reflect what the project actually became — including which non-goals quietly became goals — is doing something most teams never bother with.

**For your Ardtire docs.** You're already at a strong Moment 3 with elements of Moment 4. The gaps relative to full maturity are `runbooks/`, `sequences/`, and the `slos/` layer — all of which are naturally written against a running system rather than in advance.



---

# Documentation file manifest
## Ordered by authorship sequence — grouped into git commits

All commit messages follow Conventional Commits (`docs:` prefix throughout).
Files within each commit are written in the order listed.

---

## Phase 1 — Before any code exists

---

### Commit 01
**`docs: add project brief`**
*Written on day one, before any tooling decision is made. Forces the author to answer
"what does done mean" before any code creates false momentum.*

| File | Purpose |
|------|---------|
| `docs/PROJECT_BRIEF.md` | Problem statement, target users, explicit non-goals, success criteria, one-paragraph vision. One page maximum. |

---

### Commit 02
**`docs: add foundational ADRs for monorepo structure, database, and auth`**
*The three most consequential and hard-to-reverse decisions in any full-stack system.
Written before tooling config files are committed — the ADR justifies the config.*

| File | Purpose |
|------|---------|
| `docs/adr/0001-monorepo-and-tooling.md` | Why pnpm workspaces. Why Turborepo over Nx. Why Biome over ESLint+Prettier. |
| `docs/adr/0002-database-and-orm.md` | Why PostgreSQL. Why chosen ORM/query layer. What would trigger a future switch. |
| `docs/adr/0003-auth-architecture.md` | OIDC vs sessions. Token storage strategy. Realm/client topology if using an identity provider. |

---

### Commit 03
**`docs: add architecture overview and data model`**
*Written before the Prisma schema (or equivalent) is created. Writing the data model
in prose first forces conceptual clarity before syntax constrains thinking.*

| File | Purpose |
|------|---------|
| `docs/architecture/overview.md` | How the apps relate to each other. What talks to what. What owns what data. Not an implementation spec — a mental model document. |
| `docs/architecture/data-model.md` | Entity map and relationship narrative. The "why" behind the schema structure. |

---

## Phase 2 — First working slice (week 3–6)

---

### Commit 04
**`docs: add local development setup guide`**
*Written the moment setup required more than one non-obvious step. If you had to think
for more than 30 seconds, write it down.*

| File | Purpose |
|------|---------|
| `docs/guides/local-dev.md` | Prerequisites, clone-to-running steps, common setup failures and fixes. The single most-read document in the repo. |

---

### Commit 05
**`docs: record ADRs for API framework, job queue design, and error handling`**
*These decisions become visible only once the first slice exists. Written immediately
after the decision is made — not retroactively.*

| File | Purpose |
|------|---------|
| `docs/adr/0004-api-framework-choice.md` | Why chosen framework over alternatives. Benchmarks or tradeoffs that drove the call. |
| `docs/adr/0005-job-queue-design.md` | Push vs pull. At-least-once vs exactly-once delivery. Which jobs need idempotency and why. |
| `docs/adr/0006-error-handling-strategy.md` | How errors propagate from DB → service → API → client. The canonical error shape across the stack. |

---

### Commit 06
**`docs: add initial OpenAPI specification`**
*Hand-written at this stage, covering only the working slice. Exists now because it
forces contract thinking before the happy path hardens into assumed behaviour.*

| File | Purpose |
|------|---------|
| `docs/architecture/openapi.yaml` | API contract for all implemented endpoints. Partial at this stage — will be generated from code later. |

---

## Phase 3 — Core domain complete (month 2–4)

---

### Commit 07
**`docs: record ADRs for caching, file storage, email delivery, and rate limiting`**
*Third-party integration decisions. Each documents the vendor shortlist, selection
criteria, and what would cause a future switch.*

| File | Purpose |
|------|---------|
| `docs/adr/0007-caching-strategy.md` | Cache layer choice. TTL philosophy. Invalidation approach. |
| `docs/adr/0008-file-storage.md` | Object storage provider and SDK choice. Presigned URL strategy. |
| `docs/adr/0009-email-delivery.md` | Transactional email provider. Template rendering approach. |
| `docs/adr/0010-rate-limiting.md` | Rate limiting layer (gateway vs application). Per-route vs global strategy. |

---

### Commit 08
**`docs: add permissions matrix and core sequence diagrams`**
*The permissions matrix is often the most important single document in a complex
system. Written once the permission model is stable enough to describe definitively.*

| File | Purpose |
|------|---------|
| `docs/architecture/permissions-matrix.md` | Full subject × action × condition table. The code implements this — this document defines it. |
| `docs/architecture/sequences/auth-flow.md` | Step-by-step narrative of the full authentication and session lifecycle. |
| `docs/architecture/sequences/governance-submission.md` | (Or equivalent core domain flow.) The most complex user-facing action, traced end-to-end. |

---

### Commit 09
**`docs: add developer process guides for migrations, job types, and testing`**
*Written because someone (possibly the author) got stuck or nearly made a costly
mistake. Each guide is a crystallised lesson.*

| File | Purpose |
|------|---------|
| `docs/guides/adding-a-migration.md` | The safe migration workflow. How to handle zero-downtime schema changes. What not to do. |
| `docs/guides/adding-a-job-type.md` | Job handler contract. Registration pattern. How to write idempotent handlers. |
| `docs/guides/testing-strategy.md` | Not "how to run tests" — the philosophy. What gets unit vs integration vs e2e tested. Explicit coverage tradeoffs. |

---

### Commit 10
**`docs: add governance engine boundary decision record`**
*A decision too complex for an ADR — involving multiple packages, non-obvious
tradeoffs, and long-term architectural consequences. Lightweight RFC format.*

| File | Purpose |
|------|---------|
| `docs/decisions/001-governance-engine-boundary.md` | The defining cross-cutting constraint. Which layer owns what. Why the boundary is where it is. |

---

## Phase 4 — Pre-production (month 5–8)

---

### Commit 11
**`docs: add system context and deployment topology diagrams`**
*Added late because accurate diagrams require a stable system. Diagrams written
earlier would have misrepresented the architecture.*

| File | Purpose |
|------|---------|
| `docs/architecture/diagrams/system-context.svg` | C4-style context diagram. The system and everything external it touches. |
| `docs/architecture/diagrams/deployment-topology.svg` | How the apps are deployed. Network boundaries. Scaling units. |

---

### Commit 12
**`docs: add environment configuration and feature flag guides`**
*Environment guide written when the number of variables became impossible to hold
in memory. Feature flag guide written before the first stale flag became load-bearing.*

| File | Purpose |
|------|---------|
| `docs/guides/environment-setup.md` | Every environment variable, its purpose, its valid values, and which service owns it. |
| `docs/guides/feature-flags.md` | Flag lifecycle: creation, rollout increments, full-release, cleanup. How to avoid flag debt. |

---

### Commit 13
**`docs: define service level objectives`**
*Written before production traffic exists, as targets. Updated after production traffic
exists, as commitments. The baseline against which all alerts are calibrated.*

| File | Purpose |
|------|---------|
| `docs/slos/api-latency.md` | p50/p95/p99 latency targets per endpoint class. Error budget definition. |
| `docs/slos/worker-throughput.md` | Job processing rate targets. Queue depth thresholds. Backlog recovery criteria. |

---

### Commit 14
**`docs: add runbook index and pre-production operational runbooks`**
*The README is written first to establish the format and severity classification before
individual runbooks are authored. Each runbook follows the same template: symptoms →
immediate mitigation → root cause investigation → resolution → prevention.*

| File | Purpose |
|------|---------|
| `docs/runbooks/README.md` | Runbook index. Severity classification guide. On-call escalation path. Template for new runbooks. |
| `docs/runbooks/database-failover.md` | Primary replica failover procedure. Connection string rotation. Health verification steps. |
| `docs/runbooks/worker-queue-stuck.md` | Dead letter queue inspection. Job retry procedure. Poison message isolation. |
| `docs/runbooks/auth-service-degraded.md` | Identity provider degradation response. Session fallback behaviour. User communication template. |
| `docs/runbooks/high-error-rate-api.md` | Alert triage flow. Common causes ranked by frequency. Rollback trigger criteria. |
| `docs/runbooks/rollback-procedure.md` | Step-by-step deploy rollback. Database migration rollback. Feature flag kill-switch procedure. |

---

### Commit 15
**`docs: add caching invalidation decision record`**
*A second RFC-weight decision record. Cross-cutting enough that it affects multiple
packages and warrants more than an ADR.*

| File | Purpose |
|------|---------|
| `docs/decisions/002-caching-invalidation-model.md` | Event-driven vs TTL vs explicit invalidation. Which strategy applies to which data class and why. |

---

## Phase 5 — Production stable (month 8+)

---

### Commit 16
**`docs: add postmortem format and first incident record`**
*The README is committed first. The postmortem itself is committed within 48 hours of
the incident being resolved — while memory is accurate.*

| File | Purpose |
|------|---------|
| `docs/postmortems/README.md` | Blameless postmortem format. Index of all incidents. Severity definitions. |
| `docs/postmortems/YYYY-MM-[incident-slug].md` | First incident record. Timeline, contributing factors, impact, action items linked to tickets. |

---

### Commit 17
**`docs: add architecture evolution tracking`**
*Written once it becomes clear the system has meaningfully diverged from its initial
design. Honest documentation of drift — what changed, why it was the right call.*

| File | Purpose |
|------|---------|
| `docs/architecture/evolution/schema-changelog.md` | Narrative record of major schema changes and the real-world pressure that drove each one. |
| `docs/architecture/evolution/api-breaking-changes.md` | Log of every breaking API change, its migration path, and why it couldn't be avoided. |

---

### Commit 18
**`docs: add performance profiling and security checklist guides`**
*Both written from operational experience — the profiling guide after the first
performance incident, the security checklist after a near-miss in pre-production.*

| File | Purpose |
|------|---------|
| `docs/guides/performance-profiling.md` | How to profile the API and worker under load. Which tools, which metrics, what a bad profile looks like. |
| `docs/guides/security-checklist.md` | Pre-deploy checklist. CORS, CSP, secrets hygiene, dependency audit, auth surface review. |

---

### Commit 19
**`docs: scaffold public documentation site`**
*Added only once the public API surface is stable. Internal docs lived in docs/ first.
Only a curated, stable subset is exposed publicly.*

| File | Purpose |
|------|---------|
| `docs/site/docusaurus.config.ts` | (Or equivalent SSG config.) Site metadata, navbar, footer, Algolia search config. |
| `docs/site/docs/` | Public-facing subset of internal docs. API reference, integration guides, getting started. |
| `docs/site/blog/` | Engineering notes. Significant architectural decisions explained for external audience. |

---

### Commit 20
**`docs: update project brief to reflect production reality`**
*The most honest commit in the repository. Non-goals that became goals. Goals that
were deprioritised. Scope that expanded or contracted under real conditions.*

| File | Purpose |
|------|---------|
| `docs/PROJECT_BRIEF.md` | Version 2. Reflects what the system actually became. Not a revision of history — an honest update. |

---

## Summary

| Phase | Commits | Files | Written because |
|-------|---------|-------|-----------------|
| Before code | 1–3 | 6 | Decisions needed recording before code created false momentum |
| First slice | 4–6 | 5 | Setup friction encountered, new decisions made, first contract needed |
| Core domain | 7–10 | 11 | Integration decisions made, complex flows needed mapping, near-misses taught lessons |
| Pre-production | 11–15 | 14 | System needed to be operable by someone other than its author |
| Production stable | 16–20 | 9 | Reality diverged from plan, incidents happened, public surface stabilised |
| **Total** | **20** | **45** | |

---

*ADR template (Nygard format):*
```
# ADR-NNNN: Title

## Status
Accepted | Superseded by ADR-XXXX | Deprecated

## Context
What problem were we solving. What constraints existed. What alternatives were considered.

## Decision
What we decided to do.

## Consequences
What becomes easier. What becomes harder. What we are accepting as a tradeoff.
```

*Decision record template (RFC-weight):*
```
# Decision NNN: Title

## Status / Date
## Problem statement
## Options considered (with tradeoffs)
## Decision and rationale
## Implications for affected packages
## Open questions
```

*Runbook template:*
```
# Runbook: [Incident type]

## Severity
## Symptoms (what the alert or user report looks like)
## Immediate mitigation (stop the bleeding)
## Root cause investigation (how to diagnose)
## Resolution steps
## Prevention / follow-up work
```

*Postmortem template:*
```
# Postmortem: [Incident slug] — [Date]

## Severity / Duration / Impact
## Timeline (UTC timestamps)
## Contributing factors (blameless)
## What went well
## Action items (linked to tickets, with owners)
```


20 commits, 45 files, five phases. A few things worth noting about the structure:

**The first three commits contain no code.** That's the principal engineer pattern — the brief and the foundational ADRs exist before a single dependency is installed. Most engineers invert this and never write the brief at all.

**Commit 10 and 15 (the decision records) are deliberately not ADRs.** The `docs/decisions/` folder is for decisions too complex for the four-section ADR format — ones involving multiple stakeholders, competing options with real tradeoff analysis, and downstream consequences across multiple packages. The ADR format is for decisions; the RFC-weight format is for problems that needed a design process before a decision.

**The templates at the bottom of the file are the most practically useful part.** The four templates — ADR, decision record, runbook, postmortem — are the actual formats used at every company that does this well. They're in the file so you can copy them directly into the first file of each type when you create it.

**Commit 20 is the rarest.** Updating the project brief to honestly reflect what the system became versus what was planned — including non-goals that became goals — is something almost no engineer does. It's also the document a new team member, or a future version of yourself, would most want to exist.


---

# Ardtire Platform — Slice Manifest
## Build sequence · Gates · Deliverables

---

## Conventions

**Slice** — A vertical cut through the full stack that produces one complete, testable,
user-facing capability. Not a layer (not "build the auth layer"). A slice works
end-to-end or it is not done.

**Gate** — A hard prerequisite. You cannot start this slice until every gate condition
is true. Gates are either slice dependencies (another slice must be done) or
decision prerequisites (a specific document must exist before the decision it records
is embedded in code).

**Deliverable** — A concrete, verifiable artifact. Not "auth works" — "a user can
complete the PKCE flow in a browser and reach the member portal home screen." Each
deliverable should be falsifiable.

**Done when** — A single sentence that captures what the slice looks like from the
outside when complete. If you cannot write this sentence, the slice is not ready to
start.

**Two-register marker** — Each slice is tagged:
- `[EXTERIOR]` — serves the Society as a public legal entity
- `[INTERIOR]` — serves the Kingdom as a constitutional institution
- `[SHARED]` — infrastructure that serves both registers

The two-register boundary is an architectural invariant. No slice should blur it.

---

## Phase 0 — Foundation ✓ Complete

---

### Slice 0 — gov-api foundation `[SHARED]` ✓
Hono application, base routing, middleware chain, health endpoint, OpenAPI schema
registration stub.

**Done when:** `GET /health` returns 200 with build metadata in a running Docker container.

---

### Slice 1 — Worker and job queue `[SHARED]` ✓
Postgres-backed job queue, worker process, job registration pattern, retry and
dead-letter handling.

**Done when:** A job enqueued via gov-api is processed by the worker, with success
and failure states persisted to the database.

---

### Slice 2 — Payload CMS and founding canon `[INTERIOR]` ✓
Payload CMS configured, 79 founding canon documents seeded across constitutional
instruments, proclamations, and archive records.

**Done when:** All 79 seed documents are present in the Payload admin UI, correctly
typed and categorised.

---

### Slice 3 — Web app skeleton `[SHARED]` ✓ (partial)
SolidJS application, TanStack Router configured, base layout, unauthenticated routes
reachable.

**Done when:** The web app builds without errors and the home route renders in a
browser. *(Authentication not yet required.)*

---

## Phase 1 — Identity Foundation
*Every slice that involves a logged-in user depends on this phase. Build nothing
requiring authentication until Phase 1 is complete.*

---

### Slice 4 — Keycloak realm architecture `[SHARED]`
Three realms configured (public, member, admin). Five OIDC clients registered.
Realm export committed to `infra/keycloak/`. Dev realm bootstraps automatically
via `compose.yaml`.

**Gate:**
- [ ] ADR-0003 (auth architecture) is written and accepted
- [ ] Slices 0–3 are complete

**Deliverables:**
- [ ] `infra/keycloak/realm-export-dev.json` committed and importable
- [ ] All five OIDC clients visible in the dev Keycloak admin console
- [ ] `docs/architecture/sequences/auth-flow.md` written

**Done when:** A developer running `pnpm dev` has a fully configured Keycloak instance
with all three realms and five clients available at `localhost:8080` with no manual
steps.

---

### Slice 5 — Auth middleware in gov-api `[SHARED]`
JWT validation middleware, permission context extraction from token claims,
request-scoped auth context passed to all route handlers. AES-256-GCM token
encryption for stored tokens.

**Gate:**
- [ ] Slice 4 is complete
- [ ] ADR for token encryption strategy is written

**Deliverables:**
- [ ] `packages/auth/src/middleware.ts` — validates bearer tokens against Keycloak JWKS
- [ ] `packages/auth/src/context.ts` — typed auth context (member ID, tier, standing, roles, offices)
- [ ] A protected route in gov-api returns 401 without a valid token and 200 with one
- [ ] Unit tests cover token validation, expiry, and malformed token cases

**Done when:** Every gov-api route can declare its permission requirements and the
middleware enforces them without any route handler touching raw token claims.

---

### Slice 6 — PKCE auth flow in web app `[SHARED]`
Login, OIDC callback handling, token storage (AES-256-GCM), session refresh, logout.
Authenticated and unauthenticated route guards in TanStack Router.

**Gate:**
- [ ] Slice 5 is complete
- [ ] `.env.example` updated with all OIDC client variables

**Deliverables:**
- [ ] A user can click "Sign in", authenticate with Keycloak, and be redirected to a
  protected route
- [ ] Tokens are stored encrypted, never in plain localStorage
- [ ] Session refresh occurs silently before token expiry
- [ ] Logout clears all session state and redirects to the public home
- [ ] Route guards redirect unauthenticated users to login

**Done when:** A logged-in user session survives a browser refresh and expires
gracefully when the refresh token lapses.

---

## Phase 2 — Member Foundation
*The Member as a domain object must be fully real before any governed action is built.
The five-factor permission model must resolve correctly before it is used to gate anything.*

---

### Slice 7 — Member registration `[EXTERIOR]`
Society membership application form, Associate member creation in gov-api, email
verification job enqueued to worker, Keycloak account provisioned on verification.

**Gate:**
- [ ] Slice 6 is complete
- [ ] Slice 1 (worker) is complete
- [ ] `docs/architecture/permissions-matrix.md` first draft exists
- [ ] ADR for email delivery provider is written (ADR-0009)

**Deliverables:**
- [ ] A visitor can submit a membership application at `/join`
- [ ] Submission creates an `applicant` record in the database with `pending_verification` status
- [ ] A verification email job is enqueued and processed by the worker
- [ ] Clicking the verification link creates an Associate member and provisions a Keycloak account
- [ ] The member can log in immediately after verification
- [ ] Integration test covers the full registration → verification → login path

**Done when:** An end-to-end test can register a new member, verify their email, and
assert that the member exists in both the gov-api database and the Keycloak realm.

---

### Slice 8 — Member profile and standing `[SHARED]`
Member profile view (own), standing calculation (current standing based on activity
and compliance), tier display (Associate vs Full), permission summary.

**Gate:**
- [ ] Slice 7 is complete
- [ ] `docs/architecture/permissions-matrix.md` is complete and reviewed

**Deliverables:**
- [ ] `GET /members/me` returns full member profile with computed standing
- [ ] Standing calculation is a pure function with unit tests covering all standing states
- [ ] The web app renders a member profile page at `/portal/profile`
- [ ] Tier badge and standing indicator are visible and accurate

**Done when:** A logged-in member can view their own profile and see their current
tier, standing, and a summary of their permissions without any unexplained state.

---

### Slice 9 — Five-factor permission resolution `[SHARED]`
Full resolution of the permission model: tier × standing × role × office ×
rule_version. Permission checks available as a utility across gov-api and accessible
via a `/members/me/permissions` endpoint.

**Gate:**
- [ ] Slice 8 is complete
- [ ] `docs/architecture/permissions-matrix.md` is signed off (all 27 actions covered)

**Deliverables:**
- [ ] `packages/auth/src/permissions.ts` — pure `resolvePermissions(context)` function
- [ ] Unit tests cover all 27 actions from the permissions matrix across representative
  member states
- [ ] `GET /members/me/permissions` returns the full resolved permission set for the
  calling member
- [ ] At least two gov-api routes gate on specific permissions using the resolver

**Done when:** Every action in the permissions matrix has a corresponding test
asserting the correct allow/deny outcome for a representative member context.

---

## Phase 3 — Constitutional Archive
*The founding canon is seeded. This phase makes it accessible as a first-class surface.
The archive is the most distinctly Ardtire thing the platform does — it should be treated accordingly.*

---

### Slice 10 — Archive browsing `[INTERIOR]`
Browse and read all 79 founding canon documents on the web surface. Documents
organised by type (constitutional instruments, proclamations, archive records).
Canonical typographic rendering of constitutional text.

**Gate:**
- [ ] Slice 3 is complete
- [ ] Slice 2 (Payload CMS) is complete
- [ ] Design tokens for the Civic Codex design system (Libre Baskerville + Inter,
  civic-navy/civic-gold/civic-ivory) are defined in `packages/ui`

**Deliverables:**
- [ ] `/archive` renders a browsable index of all 79 documents grouped by type
- [ ] `/archive/[slug]` renders the full text of any document with ratification metadata
- [ ] Constitutional instruments render with distinct typographic treatment from
  administrative records
- [ ] All 79 documents are reachable and render without errors

**Done when:** Every founding canon document is readable in the browser with correct
metadata, typography, and no broken routes.

---

### Slice 11 — Archive search `[INTERIOR]`
Full-text search across the founding canon. Search results ranked by relevance with
document type and date context.

**Gate:**
- [ ] Slice 10 is complete
- [ ] ADR for search implementation written (Algolia vs local vs Payload built-in)

**Deliverables:**
- [ ] A search input on `/archive` returns ranked results in under 500ms
- [ ] Results display document title, type, excerpt with matching terms highlighted,
  and a link to the full document
- [ ] Searching for a term present in only one document returns that document as the
  top result

**Done when:** A member can find any document in the founding canon by searching for
a term or phrase from its text.

---

### Slice 12 — Document versioning and amendment lineage `[INTERIOR]`
Display version history of documents that have been amended. Show the lineage from
original to current version. Flag superseded documents clearly.

**Gate:**
- [ ] Slice 10 is complete
- [ ] At least one document in the founding canon has a version relationship defined
  in the Payload CMS schema

**Deliverables:**
- [ ] A document with a version history shows a version timeline on its detail page
- [ ] Superseded documents are marked and link to their current version
- [ ] `GET /archive/:slug/versions` returns the full version history

**Done when:** A reader encountering an older version of a constitutional document
cannot mistake it for the current version and can navigate to the canonical current text.

---

## Phase 4 — Governance Engine
*The core value proposition of the platform. gov-api is the source of truth throughout.
Decidim is strictly a participation and deliberation UI — it writes back to gov-api,
not the other way around.*

---

### Slice 13 — Proposal creation `[INTERIOR]`
A Full Member can draft and submit a governance proposal. Proposal has a type,
title, body, and supporting references. Draft state is persisted.

**Gate:**
- [ ] Slice 9 (permission resolution) is complete
- [ ] Full Member tier exists and at least one member has been promoted to Full Member
  in the test dataset
- [ ] `docs/decisions/001-governance-engine-boundary.md` is written

**Deliverables:**
- [ ] `POST /governance/proposals` creates a proposal in `draft` status
- [ ] Only members with the `submit_proposal` permission can reach draft state
- [ ] `PATCH /governance/proposals/:id` saves draft changes
- [ ] `POST /governance/proposals/:id/submit` transitions to `submitted`
- [ ] The chamber app renders a proposal creation form at `/chamber/proposals/new`
- [ ] Unit tests cover the proposal state machine (all valid and invalid transitions)

**Done when:** A Full Member can draft, edit, and submit a proposal entirely through
the web UI, and the submitted proposal appears in the gov-api database with correct status.

---

### Slice 14 — Proposal lifecycle state machine `[INTERIOR]`
Full proposal lifecycle: draft → submitted → under_deliberation → ratified |
rejected | withdrawn. State transitions are validated, logged, and produce audit
records. Notifications enqueued on key transitions.

**Gate:**
- [ ] Slice 13 is complete
- [ ] `docs/architecture/sequences/governance-submission.md` is written

**Deliverables:**
- [ ] All state transitions are implemented and guarded by permission checks
- [ ] Every transition produces an immutable audit log entry
- [ ] Invalid transitions return structured errors with the reason
- [ ] State transition events enqueue worker jobs for notification dispatch
- [ ] Integration tests cover at least three full lifecycle paths (ratify, reject, withdraw)

**Done when:** A proposal can be taken from draft to a terminal state entirely via
API calls, with a complete audit trail persisted for every transition.

---

### Slice 15 — Decidim integration `[INTERIOR]`
Decidim deployed as the deliberation UI. Proposals in `under_deliberation` status
are surfaced in Decidim for discussion and amendment. Decidim actions write back to
gov-api via webhook. gov-api remains authoritative.

**Gate:**
- [ ] Slice 14 is complete
- [ ] ADR for Decidim integration boundary written (what Decidim owns, what it doesn't)
- [ ] Decidim instance deployed in dev via `compose.yaml`

**Deliverables:**
- [ ] A proposal transitioned to `under_deliberation` in gov-api appears in Decidim
  within 30 seconds
- [ ] A comment or amendment made in Decidim is reflected in gov-api via webhook
- [ ] gov-api rejects any Decidim webhook that would create an invalid state transition
- [ ] Decidim authentication is federated through the member Keycloak realm
- [ ] `docs/adr/NNNN-decidim-integration-boundary.md` committed

**Done when:** A member can navigate from the chamber app into Decidim for deliberation
on a specific proposal and return to the chamber without losing session state, and all
Decidim activity is reflected in gov-api.

---

### Slice 16 — Voting and ratification `[INTERIOR]`
Formal voting mechanism for Full Members. Vote recording, quorum calculation,
outcome determination, ratification record production.

**Gate:**
- [ ] Slice 15 is complete
- [ ] Quorum rules and voting thresholds are defined in a decision record
- [ ] `docs/architecture/permissions-matrix.md` includes `cast_vote` and
  `ratify_proposal` actions

**Deliverables:**
- [ ] `POST /governance/proposals/:id/votes` records a vote with member identity,
  position, and timestamp
- [ ] Votes are immutable once cast
- [ ] Quorum calculation is a pure function with unit tests
- [ ] When quorum is reached and threshold met, the proposal auto-transitions to
  `ratified` or `rejected`
- [ ] A ratified proposal produces a ratification record with outcome, vote tally,
  and quorum metadata

**Done when:** A vote conducted entirely via API calls produces a ratification record
that accurately reflects the recorded votes and the applicable threshold.

---

### Slice 17 — Ratified proposals become canon `[INTERIOR]`
Ratified proposals produce new documents in the Payload CMS constitutional archive.
The governance engine closes the loop between deliberation and canon.

**Gate:**
- [ ] Slice 16 is complete
- [ ] Slice 2 (Payload CMS) and Slice 10 (archive browsing) are complete
- [ ] Document type taxonomy in Payload CMS includes a type for enacted legislation

**Deliverables:**
- [ ] A ratified proposal automatically triggers a worker job that creates a new
  Payload CMS document of the appropriate type
- [ ] The new document is visible in `/archive` within one worker cycle
- [ ] The new document links back to the originating proposal and ratification record
- [ ] The originating proposal links forward to the produced canon document

**Done when:** A proposal ratified via the governance engine is browsable as a
constitutional document in the archive without any manual intervention.

---

## Phase 5 — Legislative Chamber Surface
*The authenticated surface for Full Members. The Chamber is the Kingdom-facing participatory UI.*

---

### Slice 18 — Chamber app core `[INTERIOR]`
Chamber application shell: authenticated layout, navigation, active proposals list,
proposal detail view, participation status.

**Gate:**
- [ ] Slice 6 (PKCE auth) is complete
- [ ] Slice 13 (proposal creation) is complete
- [ ] Chamber Keycloak client is configured with correct scopes

**Deliverables:**
- [ ] `/chamber` is accessible to Full Members and redirects Associate Members with
  a clear explanation
- [ ] Active proposals are listed with status, type, and participation summary
- [ ] A proposal detail page shows the full proposal text, current status, and
  available actions for the viewing member

**Done when:** A Full Member can log into the chamber, see all proposals in active
states, and navigate to any proposal's detail without errors.

---

### Slice 19 — Amendment workflow `[INTERIOR]`
Full Members can propose amendments to proposals under deliberation. Amendment
lineage is tracked. Amendments follow the same lifecycle as proposals.

**Gate:**
- [ ] Slice 18 is complete
- [ ] Slice 15 (Decidim integration) is complete

**Deliverables:**
- [ ] `POST /governance/proposals/:id/amendments` creates an amendment linked to the
  parent proposal
- [ ] Amendment lineage is visible in the chamber UI
- [ ] Amendments can be deliberated and voted on independently
- [ ] A ratified amendment is applied to the parent proposal text and the change is
  recorded in the archive

**Done when:** A Full Member can propose, deliberate, vote on, and apply an amendment
to an existing proposal, with the full lineage visible in the chamber.

---

### Slice 20 — Division and vote UI `[INTERIOR]`
Formal voting interface within the chamber. Vote casting, live tally (where
constitutionally appropriate), and outcome display.

**Gate:**
- [ ] Slice 19 is complete
- [ ] Slice 16 (voting and ratification) is complete

**Deliverables:**
- [ ] A member with `cast_vote` permission sees a voting interface on proposals in
  `voting` state
- [ ] Casting a vote is confirmed with a receipt (vote ID, timestamp, position)
- [ ] A member cannot vote twice on the same proposal (enforced at API and UI level)
- [ ] The outcome is displayed immediately when quorum and threshold are met

**Done when:** A Full Member can cast a vote through the chamber UI, receive
confirmation, and observe the outcome when the vote closes.

---

## Phase 6 — Member Portal
*The authenticated surface for all members, Society-facing as well as Kingdom-facing.*

---

### Slice 21 — Member portal core `[SHARED]`
Authenticated member dashboard: standing status, upcoming governance events,
recent archive additions, notifications.

**Gate:**
- [ ] Slice 8 (member profile) is complete
- [ ] Slice 6 (auth flow) is complete

**Deliverables:**
- [ ] `/portal` renders a personalised dashboard for any logged-in member
- [ ] Standing status is displayed with a clear visual state (good standing, at risk,
  suspended)
- [ ] Upcoming governance events are listed with dates and participation eligibility
- [ ] Recent additions to the constitutional archive are surfaced

**Done when:** A member landing on the portal after login sees an accurate, current
summary of their standing and the platform's recent activity without any loading
errors.

---

### Slice 22 — Full Member application `[INTERIOR]`
Associate Members can apply for Full Membership. Application review workflow for
appropriate officers. Promotion recorded in gov-api and Keycloak claims updated.

**Gate:**
- [ ] Slice 21 is complete
- [ ] Slice 9 (permission resolution) is complete
- [ ] Full Member criteria defined in a decision record

**Deliverables:**
- [ ] An Associate Member in good standing sees a "Apply for Full Membership" prompt
  in the portal
- [ ] The application creates a review record in gov-api assigned to the reviewing office
- [ ] A reviewing officer can approve or decline via the admin surface (Slice 25)
- [ ] An approved application promotes the member's tier in gov-api and updates their
  Keycloak token claims
- [ ] The member's permission set changes immediately upon approval

**Done when:** An Associate Member can apply for Full Membership, an officer can
approve it, and the member's permissions are elevated without requiring them to log out
and back in.

---

### Slice 23 — Office holders and succession registry `[INTERIOR]`
Record of current office holders, appointment history, and hereditary succession
records. Kingdom-internal. Two-register boundary explicitly enforced.

**Gate:**
- [ ] Slice 22 is complete
- [ ] Constitutional basis for each office is present in the archive (founding canon)
- [ ] Two-register boundary documented for the succession data model

**Deliverables:**
- [ ] Office holder records exist in gov-api with appointment date, appointing authority,
  and tenure
- [ ] `/portal/offices` (Full Member only) shows current office holders
- [ ] Succession records for hereditary offices are stored and browsable by appropriate
  members
- [ ] No succession data is exposed on any EXTERIOR surface

**Done when:** The current holder of every defined office is recorded in the system,
their appointment is documented, and succession records are accessible to appropriate
members only.

---

## Phase 7 — Administrative Surface
*Internal administration. The tools used to operate the platform itself.*

---

### Slice 24 — Admin app core `[SHARED]`
Administrative application shell with Payload CMS admin integration. Accessible
only to members with administrative roles.

**Gate:**
- [ ] Slice 9 (permission resolution) is complete
- [ ] Admin Keycloak realm is configured (Slice 4)

**Deliverables:**
- [ ] `/admin` is inaccessible without a valid admin-realm token
- [ ] Payload CMS admin is accessible via the admin surface with SSO
- [ ] Admin navigation provides access to member management, governance oversight,
  and archive management

**Done when:** An administrator can log in once and navigate between the custom admin
UI and the Payload CMS admin without re-authenticating.

---

### Slice 25 — Member administration `[SHARED]`
View and manage members: standing adjustments, role assignments, membership
suspension, Full Member application review.

**Gate:**
- [ ] Slice 24 is complete
- [ ] Slice 22 (Full Member application) is complete

**Deliverables:**
- [ ] Administrators can search and filter all members by tier, standing, and roles
- [ ] Standing can be adjusted manually with a mandatory reason recorded in the audit log
- [ ] Roles can be assigned and revoked with the change reflected immediately in token
  claims on next session refresh
- [ ] Full Member applications can be reviewed, approved, and declined with a reason

**Done when:** An administrator can perform every member lifecycle operation through
the admin UI, and every action is reflected in the audit log.

---

### Slice 26 — Governance administration `[INTERIOR]`
Proposal oversight, moderation of Decidim content, archive management, and
governance health monitoring.

**Gate:**
- [ ] Slice 25 is complete
- [ ] Slice 17 (ratified proposals become canon) is complete

**Deliverables:**
- [ ] All proposals across all states are visible to administrators
- [ ] An administrator can intervene in a proposal lifecycle (pause deliberation,
  extend voting period) with audit logging
- [ ] Archive documents can be corrected or annotated via the admin surface
- [ ] A governance health view shows queue depths, pending reviews, and overdue items

**Done when:** An administrator has full visibility into and appropriate control over
every active governance process without needing direct database access.

---

## Phase 8 — Public Surface
*The exterior-facing surface. Society membership, public transparency.*

---

### Slice 27 — Public site `[EXTERIOR]`
Public landing page, Society about pages, membership information, and the publicly
visible face of the Ardtire Society as a legal entity.

**Gate:**
- [ ] Slice 3 (web app skeleton) is complete
- [ ] Two-register boundary is explicit in the navigation architecture (no Kingdom-
  internal content surfaced here)

**Deliverables:**
- [ ] `/` renders the public home with Society identity, mission, and membership invitation
- [ ] `/about` covers the Society's public-facing purpose
- [ ] `/membership` describes Associate membership and its benefits
- [ ] No authenticated routes or Kingdom-internal content is reachable from public navigation

**Done when:** A visitor with no account can understand what the Ardtire Society is,
what membership offers, and how to apply — entirely from public pages.

---

### Slice 28 — Society membership application `[EXTERIOR]`
Public application form for Associate membership. This is the top of the member
funnel. Connects to Slice 7 (member registration).

**Gate:**
- [ ] Slice 27 is complete
- [ ] Slice 7 (member registration) is complete

**Deliverables:**
- [ ] `/join` renders a public application form with no login required
- [ ] Submission invokes the same registration path as Slice 7
- [ ] Applicants receive a confirmation email immediately and a verification email
  within one worker cycle
- [ ] Form validates inline with clear field-level errors

**Done when:** A visitor can find and complete the membership application from the
public site and receive a verification email without any manual intervention.

---

### Slice 29 — Public transparency feed `[EXTERIOR]`
Publicly viewable feed of ratified governance decisions. The exterior-facing record
of the Society's legislative activity.

**Gate:**
- [ ] Slice 27 is complete
- [ ] Slice 17 (ratified proposals become canon) is complete
- [ ] Decision record written for what governance data is appropriate for public
  disclosure vs Kingdom-internal only

**Deliverables:**
- [ ] `/decisions` lists all ratified proposals with title, date, and outcome
- [ ] Each decision links to the resulting canon document in the archive if publicly
  designated
- [ ] Kingdom-internal deliberation content (vote tallies, amendment debates) is not
  exposed on this surface
- [ ] The feed is paginated and filterable by date and proposal type

**Done when:** A non-member can read the public record of every governance decision
the Society has ratified, without accessing any Kingdom-internal deliberation content.

---

## Phase 9 — Communications
*Transactional and notification infrastructure. Most of the worker plumbing exists from Slice 1.
This phase makes it complete and member-controlled.*

---

### Slice 30 — Transactional email `[SHARED]`
Full suite of transactional emails: member welcome, email verification, governance
notifications, standing alerts, office notifications.

**Gate:**
- [ ] Slice 1 (worker) is complete
- [ ] ADR-0009 (email delivery) is written
- [ ] `packages/email` templates exist for all email types

**Deliverables:**
- [ ] All email types from the full platform are implemented as worker jobs
- [ ] Emails render correctly in common clients (tested via Mailtrap or equivalent)
- [ ] Failed email jobs are retried with exponential backoff and land in the dead
  letter queue after max retries
- [ ] No email is sent synchronously — all dispatch is via the job queue

**Done when:** Every system event that should trigger an email does so reliably and
asynchronously, with failures visible in the dead letter queue rather than silently lost.

---

### Slice 31 — Notification preferences `[SHARED]`
Member control over which email notifications they receive. Mandatory emails
(security, standing alerts) cannot be disabled.

**Gate:**
- [ ] Slice 30 is complete
- [ ] Slice 21 (member portal) is complete

**Deliverables:**
- [ ] `/portal/settings/notifications` renders a preference panel
- [ ] Preferences are persisted per member and respected by the email dispatch logic
- [ ] Mandatory notifications are displayed as such and cannot be toggled off
- [ ] Preference changes take effect within one worker cycle

**Done when:** A member can disable governance digest emails and subsequently not
receive them, while still receiving standing alerts.

---

## Phase 10 — Production Readiness
*The system must be operable before it is operated.*

---

### Slice 32 — Staging environment `[SHARED]`
Full system deployed to Fly.io staging. All five apps running. Smoke tests passing.
Staging mirrors production configuration except for secrets.

**Gate:**
- [ ] All Phase 1–9 slices are complete
- [ ] `docs/runbooks/` contains entries for database failover, worker queue stuck,
  auth service degraded, high error rate, and rollback procedure
- [ ] `docs/slos/` entries are written for API latency and worker throughput
- [ ] All Fly.io `fly.toml` configs are committed to `infra/fly/`

**Deliverables:**
- [ ] All five apps are reachable at their staging URLs
- [ ] A full member registration → verification → login → proposal → ratification
  path completes successfully in staging
- [ ] Smoke test suite in CI passes against the staging environment
- [ ] Monitoring alerts are configured and firing to a test channel

**Done when:** The staging environment can be destroyed and rebuilt from infrastructure
configuration alone, and the smoke test suite passes after rebuild.

---

### Slice 33 — Monitoring and alerting `[SHARED]`
Error rate, latency, queue depth, and worker throughput alerts calibrated to the
SLOs defined in `docs/slos/`. Dashboards cover all five apps.

**Gate:**
- [ ] Slice 32 is complete
- [ ] SLO documents are reviewed against observed staging behaviour and updated if needed

**Deliverables:**
- [ ] Error rate alerts fire when API error rate exceeds SLO threshold for 5 minutes
- [ ] Latency alerts fire when p95 exceeds the defined target
- [ ] Worker queue depth alert fires when the queue exceeds a defined backlog threshold
- [ ] All alerts are documented in the relevant runbooks
- [ ] `infra/monitoring/alerts.yaml` is committed and applied via CI

**Done when:** Deliberately introducing a 10% error rate in staging triggers an alert
within five minutes.

---

### Slice 34 — Production deploy `[SHARED]`
Production environment live. DNS configured. SSL verified. Data migration from any
prior state applied. Production secrets rotated from staging secrets.

**Gate:**
- [ ] Slice 33 is complete
- [ ] `docs/guides/security-checklist.md` is written and signed off
- [ ] All production secrets are stored in Fly.io secrets, not in any committed file
- [ ] Backup procedure (Slice 36) is complete before production carries real data

**Deliverables:**
- [ ] All five apps are reachable at their production domains over HTTPS
- [ ] SSL certificates are valid and auto-renewing
- [ ] The `deploy-production.yml` workflow requires manual approval before executing
- [ ] A full smoke test suite passes against production immediately after deploy

**Done when:** The production deployment pipeline can be triggered, completes without
errors, and the smoke test suite passes against the live system.

---

### Slice 35 — Performance baseline `[SHARED]`
Load test against staging under realistic traffic assumptions. Baseline metrics
recorded. Bottlenecks identified before they are encountered under real load.

**Gate:**
- [ ] Slice 32 (staging) is complete

**Deliverables:**
- [ ] `benchmarks/api-load/` contains a load test script and results for the five
  most trafficked endpoints
- [ ] `benchmarks/db-query/` contains query performance results for the five slowest
  queries identified under load
- [ ] At least one performance improvement was made as a result of the load test
- [ ] Results are committed as a markdown report with the baseline date

**Done when:** The system's behaviour under 10× expected load is understood and
documented before real members join.

---

## Phase 11 — Operational Maturity
*Not features. The properties that make the system safe to operate over time.*

---

### Slice 36 — Backup and recovery `[SHARED]`
Automated database backups. Tested recovery procedure. Recovery time objective
defined and tested.

**Gate:**
- [ ] Slice 34 (production deploy) is complete

**Deliverables:**
- [ ] Automated daily backups are running and stored in a separate location from
  the primary database
- [ ] `scripts/backup-db.sh` and `scripts/restore-db.sh` are committed and documented
- [ ] A recovery drill has been performed and the procedure is documented in
  `docs/runbooks/database-restore.md`
- [ ] The recovery time from a backup is measured and within the defined RTO

**Done when:** The database can be fully restored from a backup in a documented,
repeatable procedure that has been tested at least once.

---

### Slice 37 — Security audit `[SHARED]`
OWASP checklist review, dependency audit, secrets hygiene verification, auth surface
review, CORS and CSP configuration verification.

**Gate:**
- [ ] Slice 34 is complete
- [ ] `docs/guides/security-checklist.md` exists

**Deliverables:**
- [ ] All items in `docs/guides/security-checklist.md` are checked and signed off
- [ ] `pnpm audit` returns zero high or critical vulnerabilities
- [ ] CORS policy is explicitly configured on all five apps and reviewed
- [ ] CSP headers are present and correctly scoped on web-facing surfaces
- [ ] Secrets rotation procedure is documented in `scripts/rotate-secrets.sh`

**Done when:** Every item in the security checklist is verified against the production
system and any findings are either resolved or accepted with a documented rationale.

---

### Slice 38 — Public documentation site `[EXTERIOR]`
Public-facing documentation site live at `docs.{domain}`. Covers the public API
surface, membership guide, and governance process overview.

**Gate:**
- [ ] Slice 34 is complete
- [ ] The public API surface is stable (no breaking changes planned)
- [ ] `docs/site/` scaffold exists (from the docs manifest)

**Deliverables:**
- [ ] `docs.{domain}` is live and indexed by search
- [ ] API reference covers all public endpoints
- [ ] Membership guide covers the full application → verification → portal path
- [ ] Governance process overview covers proposal creation through ratification
  from a member's perspective

**Done when:** A prospective member can understand how to join, what the platform
does, and how governance works — entirely from the public documentation site.

---

## Manifest summary

| Phase                       | Slices | Status                        | Unlocks                   |
|-----------------------------|--------|-------------------------------|---------------------------|
|  0 — Foundation             | 0–3    | ✓ Complete                    | Everything                |
|  1 — Identity               | 4–6    | Not started                   | All authenticated work    |
|  2 — Member foundation      | 7–9    | Blocked on Phase 1            | Governance, portal        |
|  3 — Constitutional archive | 10–12  | Blocked on Phase 1            | Governance record-keeping |
|  4 — Governance engine      | 13–17  | Blocked on Phase 2 + 3        | Chamber, transparency     |
|  5 — Legislative chamber    | 18–20  | Blocked on Phase 4            | Full Member participation |
|  6 — Member portal          | 21–23  | Blocked on Phase 2            | Member self-service       |
|  7 — Administrative surface | 24–26  | Blocked on Phase 5 + 6        | Operations                |
|  8 — Public surface         | 27–29  | Blocked on Phase 4 (Slice 17) | Public presence           |
|  9 — Communications         | 30–31  | Blocked on Phase 8            | Member experience         |
| 10 — Production readiness   | 32–35  | Blocked on Phases 1–9         | Live system               |
| 11 — Operational maturity   | 36–38  | Blocked on Phase 10           | Long-term health          |
| **Total** | **39 slices**   | **4 done · 35 remaining**              |                           |

---

## Critical path

The single sequence that everything else depends on:

```
Slice 4 (Keycloak)
  → Slice 5 (auth middleware)
    → Slice 6 (PKCE flow)
      → Slice 7 (registration)
        → Slice 9 (permission resolution)
          → Slice 13 (proposal creation)
            → Slice 14 (lifecycle)
              → Slice 17 (ratified → canon)
                → Slice 32 (staging)
                  → Slice 34 (production)
```

Every other slice is parallel work relative to this path. If time is constrained,
protect this sequence above all else.

---

## Two-register gate (applies globally)

Before any slice that touches member data, governance data, or archive data, ask:

1. Which register does this data belong to?
2. Is the surface rendering it the correct register surface?
3. Is there any path by which INTERIOR data could reach an EXTERIOR surface?

If you cannot answer all three questions for a slice, do not start it.


39 slices total. 4 done. 35 remaining across 11 phases.

A few things worth flagging about the structure:

**The critical path is the most important section.** Ten slices deep, from Keycloak to production. Everything else in the manifest is parallel work relative to that spine. If you ever feel uncertain about what to work on next, the answer is whichever critical path slice isn't done yet.

**Phase 1 is the true blocker.** Slices 4–6 (Keycloak → auth middleware → PKCE flow) are the gate for almost the entire platform. Nothing with a logged-in user can be meaningfully built until those three are complete and solid. Given that Slice 3 (web app) is already partially done, Phase 1 is the correct immediate focus.

**The two-register gate at the bottom is meant to be used every time.** Not just as a reminder — as an actual checklist question you ask before starting any slice that touches data. The boundary is easy to violate accidentally when moving fast, and it's the kind of thing that becomes very expensive to unpick later.

**Phases 3 and 4 can partially overlap.** The archive browsing slices (10–12) don't depend on the governance engine at all — they depend only on Phase 1 and the already-complete Payload CMS seed. Once Phase 2 is done, you could run archive and governance engine work simultaneously if you want to vary the type of work.




---




70 capabilities across 19 phases. Filter by persona to see what each user type can do and in what order it becomes available to them.

A few observations worth drawing out:

The visitor capabilities tell the most important story about sequencing. Capabilities 1–3 (public presence) and 24–28 (public archive and transparency) are separated by 21 capabilities in the build order. That gap exists because the transparency feed and public archive depend on the governance engine producing ratified decisions — there's nothing to show a visitor there until the interior machinery has run at least once. The public surface and the interior surface finish together, not separately.

Filtering to "full member" shows the densest persona — 40 of the 70 capabilities. That concentration reflects where the platform's core value lives. If the Full Member experience is thin or broken, the platform doesn't work regardless of how good everything else is.

The officer capabilities are deliberately sparse. Officers have a narrow but consequential surface: application review, succession records, and governance observation. That narrowness is intentional — officers acting through the platform should have limited but well-defined affordances, not a general administrative surface.

Capability 43 — finding enacted legislation in the archive — is the only one shared across visitor, associate, and full member. It's also the one capability that completes the loop between the interior governance engine and the exterior public face of the Society. Everything in Phase 4 of the slice manifest flows toward making that single capability real.