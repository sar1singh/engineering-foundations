# Phase 0 — Repository Audit and Implementation Specification

- **Date:** 2026-12-27
- **Repository:** `sar1singh/engineering-foundations` (PUBLIC), branch `main`
- **Base commit:** `0cd3e9f` at audit time. The remote merge/Phase 1 base is `8460eb792cf91ef28b28a369eb1724ad760707f4`; local `main` remains stale at `0cd3e9f`.
- **Mode:** read-only inspection. No application code was changed for this document.
- **Scope:** whole repository, not just `03-projects/EngineeringOS`.

Method: every claim below was checked against a file in the working tree or via `git grep` / `git ls-files`. Absence claims were checked with searches, not assumed. Where the brief and the code disagree, the code is reported as the finding.

---

## 0. Corrections to the brief (verified before planning)

| Brief claim | Verified finding | Consequence |
|---|---|---|
| "Progress tracking is currently partly browser-local." | True, but narrower than stated. `src/lib/providers/app-services.ts` lazily wires `prismaProgressRepository` (UserProgress / UserTopicProgress / UserTaskProgress). Local writes exist in exactly two features: `src/components/labs/LabCompletionControls.tsx` (`engineeringos.lab.<id>.complete`) and `src/components/architect-track/TrackDashboard.tsx` (localStorage progress for the SA track). `LocalCodeRunner.tsx` uses localStorage for editor state, not progress. | Fix the two feature writes, not the whole system. The persistence abstraction is sound. |
| "Eleven topic IDs do not map to the canonical Master Syllabus." | Partially wrong. 10 of the 11 proposed IDs have zero references outside the track/mapping docs. `security-architecture-review` already exists canonically as `topic-security-architecture-review` (`src/data/founder-beta/master-topics.ts`, `capabilities.ts`, `daily-missions.ts`, `interview-tracks.ts`, `runtime-fetch-preview/page.tsx`). | Treat as one reuse + ten mapping decisions, not eleven additions. |
| "`/today` needs to become aware of the canonical learning track." | `/today` exists (`src/app/today/page.tsx`) but is a static cockpit built from `src/data/founder-success-experience.ts`: hardcoded "90 min", a mock interview score, and a fixed lesson link (`/syllabus/graph-bfs`). It reads no progress, roadmap, or track data. | Real work, but the fix is a data/selector change, not a new page. |
| "Some labs need structured application-level content." | Partially unverified. Lab completion is a boolean in localStorage with no structured evidence record; I did not audit every lab's lesson/assessment content. | Scope phase 4/5 work to lab evidence models first, then content gaps per lab. |
| Portfolio is missing. | It exists as `04-portfolio/lab-hub` (Next.js, routes `/work`, `/work/[slug]`, `/learn`, `/lab`, `/d/[slug]`) plus `04-portfolio/case-studies` and a resume PDF. It is a lab/content hub with a journal feed, not the editorial SarwanLabs site described in the brief. | **Superseded 2026-12-27:** build `04-portfolio/sarwanlabs/` fresh; do not reuse the lab-hub skeleton, architecture, or UI. |

---

## 1. Current architecture map

### 1.1 Repository shape

```text
00-control/                     73 tracked files: control docs, cheat sheets, B1/client reference vault, STATE.md
01-learning/                    empty (notes destination, unused)
02-practice/dsa/                DSA practice material
03-projects/EngineeringOS/      Next.js 16 App Router app: curriculum, progress, interview, quality gates
04-portfolio/sarwanlabs/         Active SarwanLabs portfolio: Next.js static export, 12 route modules (9 existing + `/systems-lab` + `/case-studies` + `/case-studies/[slug]`), 6 design exercises
04-portfolio/case-studies/      Case-study content
04-portfolio/_archive/          legacy static site + archived Astro project (with node_modules/dist)
04-portfolio/                   PORTFOLIO_REDESIGN_SPEC.md, resume PDF
apps/internal-track-accelerator  quarantined Next.js study app (no client facts/exports by design)
apps/bootstrap/                 AWS bootstrap (envs/bootstrap, CDK/Terraform assets per repo)
99-archive/                     empty
```

**Post-correction (2026-12-27):** `04-portfolio/sarwanlabs/` is the active portfolio. `04-portfolio/lab-hub/` was retired and removed from the public tree (secure backup outside the repo); its `/work`, `/learn`, `/lab`, and `/d/[slug]` routes are gone. The map above is the as-of audit snapshot; this paragraph is the verified current state.

Root `package.json` is a stub (`test` → `node ./hello.js`); each app owns its scripts. There is no root workspace or unified test runner.

### 1.2 EngineeringOS (`03-projects/EngineeringOS`)

- **Stack:** Next.js 16 App Router, React, TypeScript, Tailwind with `eo-*` design tokens, Recharts, React Flow for `/graph`.
- **Data:** Prisma + PostgreSQL target (`prisma/schema.prisma`, `prisma/seed.ts`, `src/lib/db/prisma.ts`). Local dev DB `prisma/dev.db` is gitignored.
- **Architecture:** repositories (`src/lib/repositories/*-repository.ts`) behind services (`src/lib/services/*`); `src/lib/providers/app-services.ts` selects mock vs Prisma implementations lazily, so UI code does not know the store.
- **Domain models:** Topic, Subtopic, TopicRelation, LearningModule, PracticeTask/Subtask, ProblemStatement/Example/TestCase, InterviewQuestion, ReferenceLink, RevisionPrompt/QueueItem, EvaluationRubric/Criterion, ExplainBackAttempt, AIEvaluationResult, UserProgress, UserTopicProgress, UserTaskProgress, LearnerProfile, UserWeakArea.
- **Routes:** `/syllabus`, `/syllabus/[topicId]`, `/topics/[topicId]`, `/graph`, `/today`, `/progress`, `/interview-rounds`, `/practice/[taskId]`, `/answer-builders`, `/courses`, `/architect-track`, `/weak-areas`, `/founder-beta/*`, `/quality`, `/settings`, auth routes.
- **Quality:** 19 Vitest contracts under `src/lib/quality/`, `npm run test:quality`, full `npm test` (Vitest), Playwright E2E, ESLint, `tsc --noEmit`, route smoke scripts (`smoke:mock`, `smoke:prisma`), `db:verify-target`.
- **Track:** `src/data/syllabus/solution-architect-track.ts` holds 5 levels, 30 topics, 12 labs with its own ID namespace (`L1-M1`, …) and a progress map of knowledge/practice/implementation/interview dimensions.

### 1.3 Portfolio (historical: `04-portfolio/lab-hub`, retired)

Next.js App Router at `app/` (not `src/app`), routes `/work`, `/work/[slug]`, `/learn`, `/lab`, `/d/[slug]`. Content is generated/TS: `content/projects.ts` (project case cards) and `content/learning.ts` (terms/tasks). The former journal feed (`content/DAILY_JOURNAL.md`, copied from private `lifeos-hq`) was removed in the scrub commit; see `SCRUB_LOG.md`. `demos/` holds two placeholder static containers (booking, outbox) served on separate ports via `compose.yaml`.

**Active replacement:** `04-portfolio/sarwanlabs/` is a Next.js App Router static export with routes `/`, `/about`, `/experience`, `/projects`, `/projects/[slug]` (6 exercises), `/architecture`, `/writing`, `/resume`, `/contact`. See `PORTFOLIO_REDESIGN_SPEC.md`.

### 1.4 Other apps

`apps/internal-track-accelerator` is a standalone Next.js study app (artifact builder, exam, HLD simulator, jargon, mock panel, roadmap) with data modules including a SAD fixture. It is quarantined: intended for private use only, no public facts or exports.

---

## 2. Curriculum map

- **Canonical Master Syllabus:** the `SyllabusTopic` data modules under `src/data/syllabus/` (algorithm, aws, database, dsa phases, js phases, nodejs phases, lld, security, performance, system-design, interview, staff-em, strategic-roadmap, aws-hld-deepening) plus `src/data/mock-syllabus.ts` and the founder-beta `master-topics.ts`. Canonical identity is a **slug** (e.g. `hashmap-frequency`, `graph-bfs`) or a `topic-*` id in founder-beta data.
- **Career Execution Track (already integrated):** five levels, 30 topics, 12 labs in `solution-architect-track.ts`, with explicit `topicSlugs` pointing at canonical slugs, prerequisites, lab ids, estimated minutes, and four-dimension progress. The track is a projection; it does not own topic identity.
- **Overlap:** the track reuses canonical slugs by design; no duplicate topic IDs because the track uses a separate `L*-M*`/`L*-T*` namespace. One exception handled as a mapping decision: `security-architecture-review` → canonical `topic-security-architecture-review`.
- **Gaps confirmed:** the sequence in the brief (terminology → foundations → NFRs → clarification → capacity → API/data model → components → HLD → data flows/failures → trade-offs → LLD → timed interview) is not represented as an explicit ordered prerequisite chain in the track data; prerequisites exist per topic but not as a curated "system-design method" spine. This is a content/backlog item, not a data-model problem.
- **Do not:** re-import the ZIP, duplicate the five levels, or create a second syllabus store.

---

## 3. Persistence and progress map

- **Abstraction:** repository interfaces (`progress-repository.ts`, `topic-repository.ts`, …) with Prisma and mock implementations; `app-services.ts` picks the implementation and lazy-loads Prisma modules.
- **Reads/writes that work through the abstraction:** `/progress` reads `progressSummaryService` (readiness, completed topics/tasks, weak topics); topic completion writes via `markTopicComplete` / `markTaskComplete`.
- **Writes that bypass it (verified):**
  - `LabCompletionControls.tsx` → localStorage boolean per lab; no server record, no evidence, no timestamp/assessment.
  - `TrackDashboard.tsx` → localStorage JSON for the SA track; not visible to the rest of EngineeringOS or to any future PostgreSQL move.
  - `LocalCodeRunner.tsx` → localStorage for code/editor state only (acceptable, not progress).
- **Schema gaps for the mission's model:** no `StudySession`, `LearningEvent`, `Assessment`, or `CodingSubmission` tables. Existing tables cover topic/task progress, explain-back attempts, AI evaluations, revision queue, weak areas. Accountability (scheduled/started/completed/missed/rescheduled, actual duration) needs new tables or a separate store; do not infer duration from scheduled time.
- **Rule to enforce in code:** every progress mutation writes an event with source, timestamp, and evidence; AI-generated updates must pass the same validation as manual ones; canonical curriculum data is read-only to the mentor.

---

## 4. Portfolio inventory

- `04-portfolio/lab-hub`: working Next.js hub; `/work` and `/work/[slug]` render `content/projects.ts`; `/learn` renders `content/learning.ts`; `/lab` and `/d/[slug]` are demo shells. README documents ports 3000/3001/3002 and a Docker Compose setup; demos are placeholder nginx static pages. **Retired 2026-12-27** — moved outside the public repo to a secure backup.
- `04-portfolio/sarwanlabs/`: new static-first SarwanLabs portfolio (Next.js App Router, 12 route modules, 6 projects), built 2026-12-27 with no lab-hub code or design carryover. `/projects` and `/projects/[slug]` are shared-component compatibility wrappers; `/case-studies` and `/case-studies/[slug]` are canonical routes.
- `04-portfolio/case-studies`: case-study content (inventory not exhaustively enumerated in this pass).
- `04-portfolio/_archive/legacy-static`: old single-page site (`index.html`, `data.js`, `app.js`, `admin.html`).
- `04-portfolio/_archive/sarwanlabs-astro-decap`: full Astro project (including `dist/`, `node_modules/`, `NDA_GUARDRAILS.md`, deploy plan). Generated/build output should not be carried forward.
- `04-portfolio/Sarwan_Singh_Software_Architect_Resume.pdf`: resume artifact.
- `04-portfolio/PORTFOLIO_REDESIGN_SPEC.md`: prior light-first editorial spec replaced by the approved dark graphite/cobalt/amber Stitch direction; privacy gate added; resume PDF and legacy assets removed/quarantined from the public worktree.
- **Gaps:** no SarwanLabs home/about/resume/work/architecture/labs/demos/writing/contact set as an editorial site; no MDX/markdown content pipeline; no video/embed model; no public-demo registry; no accessibility/perf baseline.

---

## 5. Confidentiality and legacy-file audit

**Facts:**

- The repository is **PUBLIC** (`gh repo view` → `visibility: PUBLIC`).
- `00-control/` had **73 tracked files** containing employer/client-specific material at audit time; 12 were removed in the scrub (see `SCRUB_LOG.md`).
- `04-portfolio/lab-hub/content/DAILY_JOURNAL.md` was copied from private `lifeos-hq` notes and was tracked in the public repo. **Removed 2026-12-27** (local copy retained outside the repo); see `SCRUB_LOG.md`.
- `apps/internal-track-accelerator/src/data/*.ts` contained client/SAD-style content (including a SAD fixture module). **Removed 2026-12-27** (local copy retained outside the repo); see `SCRUB_LOG.md`.
- `04-portfolio/_archive/legacy-static/` contained employer/client names across its bio and project entries. **Removed 2026-12-27** (local copy retained outside the repo).
- `04-portfolio/PORTFOLIO_REDESIGN_SPEC.md` named former employers and a compensation/hosting plan; redacted 2026-12-27.
- Root `README.md` contained target compensation figures; redacted 2026-12-27.
- The raw reference folder was moved outside the repository on 2026-12-27 (untracked and git-ignored before the move); it is not published.
- `04-portfolio/_archive/sarwanlabs-astro-decap` includes a private-notes-oriented Astro project and build output; `NDA_GUARDRAILS.md` correctly states the public-repo risk.

**Constraint:** history is public and must not be rewritten or force-pushed. Removing files now does not remove them from history. This is a disclosure decision for the founder, not a coding task.

**Recommendations (no action taken):**

1. Stop adding employer/client-specific content to this public repo; move private working material to a private repo (`lifeos-hq` already exists for that).
2. Scrub the working tree of the items above where they are not needed, keeping a short, non-identifying record of what was removed and why.
3. Decide repository visibility deliberately. If it must stay public, accept the historical exposure and keep all future content NDA-safe; if it can change, that is a founder decision with public-portfolio consequences.
4. Add a pre-commit/CI guard that fails on the configured confidential terms (former employer/client names, the former client initiative, raw reference folders, compensation figures, and `.env`-like patterns) in tracked content.
5. Do not commit the archived Astro project's `node_modules`/`dist`; treat `_archive` as read-only history.

---

## 6. Proposed target architecture

**Two products, one identity, no shared runtime.**

- **SarwanLabs (public, static-first):** Next.js static export (existing app framework), approved dark graphite/cobalt/amber Stitch design, Inter/JetBrains Mono, strong typography, thin rules, technical diagrams as inline SVG, generous whitespace. Current route modules: `/`, `/about`, `/experience`, `/projects`, `/projects/[slug]`, `/architecture`, `/writing`, `/resume`, `/contact`, `/systems-lab`, `/case-studies`, `/case-studies/[slug]`. `/projects` and `/projects/[slug]` are shared-component compatibility wrappers; `/case-studies` and `/case-studies/[slug]` are canonical. Content in TS data with evidence/provenance; no database, no auth, no server functions at launch. Deploy only with explicit approval; DNS/domain not purchased. This map is a corrected target/addendum; the pre-correction `/work`, `/labs`, `/demos`, and `/writing/[slug]` routes are historical and are not current.
- **EngineeringOS (private/local, stateful):** remains the source of truth for curriculum, progress, assessments, sessions, and career-readiness. Existing Next.js/Prisma app evolves in place; storage abstraction stays; new tables for sessions/events/assessments/submissions; planner reads progress and emits one recommendation with prerequisite risk.
- **Connection:** portfolio consumes curated, published summaries (MDX/JSON), not live learner data. No bi-directional sync. AI provider stays behind a replaceable interface; no new agent framework.
- **Design guardrails:** no gradients/glassmorphism/dashboard-card-grid patterns, no fake metrics, no auto-playing motion, accessible contrast and keyboard flow, mobile-first PWA shell later (service worker + notifications only after a device test; no claim of background delivery).

---

## 7. Phased backlog (small, reviewable changes)

| Phase | Deliverable | Exit criteria | Depends on |
|---|---|---|---|
| 0 | This audit/spec | Founder review; decisions recorded on visibility, content scrub, first milestone | — |
| 1 | Verified spec + backlog owner (this doc, then refinements) | Scope frozen for phase 2; no code changes | Phase 0 |
| 2 | SarwanLabs static prototype: home, about, projects index + details, resume, Systems Lab landing, Case Studies index/detail, responsive, dark Stitch, `npm run build` passing | Locally viewable; no confidential strings; privacy gate clean; screenshot/DOM checklist; PR reviewed | Phase 1 |
| 3 | Reconcile career execution track with canonical syllabus: explicit method spine, map/reuse the one existing topic, 10 mapping decisions, no duplicate IDs | Mapping doc updated; tests for IDs/prereqs; no new syllabus store | Phase 1 |
| 4 | Learner state: sessions/events/assessments/submissions tables, repository methods, validated events, migration path check | Migration runs; events carry source/timestamp/evidence; UI reads service | Phase 3 |
| 5 | Autonomous planner + teaching protocol: diagnostic → lesson → checks → exercise → assessment → feedback → next; override with prerequisite warning | Planner tests with fixture progress; no topic complete from view alone | Phase 4 |
| 6 | Assessments and persistent progress updates: quizzes, architecture exercises, coding submissions, scoring rubrics | End-to-end test: submit → score → progress → next recommendation | Phase 5 |
| 7 | Accountability: calendar/Hermes/Telegram integration, session start/stop, missed/reschedule policy, weekly adherence | Integration documented with real tool/permission audit; no tokens in repo; dry run | Phase 4 |
| 8 | PWA: installable shell, today dashboard, notifications with permission handling and device-tested claims | Installable on a real device; notification behavior documented, not assumed | Phase 6 |
| 9 | Career-readiness intelligence + public evidence workflows: role maps, readiness dimensions, publishable case-study flow | Readiness explains role relevance; publish flow excludes confidential content | Phases 3–8 |

Rules: one phase per PR where possible; no deployment/domain/VPS without explicit approval; no history rewrite.

---

## 8. Dependencies and risks

- **Time:** ~1 h weekdays / 4 h weekends. Phase 2 is the only phase sized for a first visible win; later phases need multiple sessions each.
- **Planning/procrastination risk:** the system should output one next action per day, not a menu. Spec and backlog must stay short enough to act on.
- **Confidentiality:** public repo history contains client/employer material; any further publication risk is cumulative. This is the highest-severity item.
- **Technical:** Prisma/PostgreSQL readiness must be verified before phase 4 (`db:verify-target`); the mock path can mask schema gaps.
- **External:** Google Calendar/Hermes/Telegram permissions are unknown; integration must be designed provider-independent and implemented only after an actual tool/API audit.
- **Cost:** AWS labs remain free-tier-first with cleanup; portfolio hosting should stay free/static until there is demand.
- **Scope creep:** the five pillars and nine phases are a map, not a queue. Phase 2 first.

---

## 9. Definition of Done — first milestone

**Milestone:** a locally viewable SarwanLabs portfolio prototype + this verified specification.

- [ ] `04-portfolio` prototype builds: `npm run build` succeeds (or the chosen app's equivalent).
- [ ] `/` renders locally with the editorial layout; `/projects` and one project detail render; responsive check at mobile and desktop widths.
- [ ] No confidential strings in the prototype: search for the configured confidential terms, compensation figures, and raw reference folders.
- [ ] No `node_modules`/`dist`/`.next` committed; archive content excluded from the prototype.
- [ ] This document updated with decisions: repository visibility position, content-scrub list, and any deferred items.
- [ ] Tests/quality gates run on the changed app and results recorded honestly (including pre-existing failures).
- [ ] Phase 1 branch `feat/sarwanlabs-stitch` is isolated and uncommitted; no commit/PR/merge; no changes to `main` beyond the merged PR #3.

**Not in this milestone:** the full nine phases, PWA, calendar/Telegram integrations, database migrations, or deployment.

---

## 10. Post-correction addendum (2026-12-27)

The portfolio direction was corrected: `lab-hub` must not be reused or extended. The SarwanLabs build is fresh at `04-portfolio/sarwanlabs/` with its own design system, information architecture, and page set (home, about, experience, projects, architecture, writing, resume, contact). `lab-hub` was retired and moved outside the public repository to a secure backup. Sections 1.3 and 4 describe the pre-correction state; the "reuse the app skeleton" consequence is withdrawn.

Verification at build time: `npm run build` passes with 12 route modules and all dynamic detail outputs; `/systems-lab`, `/case-studies`, `/projects`, and all project/case-study detail routes return 200; no horizontal overflow at 1280/390; no broken images; all tap targets ≥44px; privacy gate clean; 15/15 tests pass. The prototype is static-first (no database); animations, interactive lab topology, case-study playback, contact backend, new content, deployment, commits, PRs, and `main` changes are deferred.

---

## 11. Phase 1 implementation addendum (2026-12-27)

- Worktree: `../sarwanlabs-stitch` at `8460eb792cf91ef28b28a369eb1724ad760707f4`; branch `feat/sarwanlabs-stitch`; uncommitted. The existing `feat/integration-api` worktree was not modified.
- File scope includes `app/globals.css`, `app/layout.tsx`, shared header/footer, new `app/systems-lab/page.tsx`, new `app/case-studies/page.tsx` + `app/case-studies/[slug]/page.tsx`, shared `CaseStudiesIndex`/`ProjectDetail`, compatibility wrappers for `app/projects/page.tsx` and `app/projects/[slug]/page.tsx`, navigation/content tests, privacy test, CI workflow, and documentation/privacy files.
- Privacy: private backup at `C:/Users/sar1s/Documents/MyWork/sarwanlabs-private-backup/2026-12-27/`; public worktree removed the root/public resume PDFs, `proj-*` client images, and the Shiplink case-study markdown. `scripts/check-privacy.sh` adds PDF text extraction, filename scanning, and image metadata review. No history rewrite, deployment, commit, PR, or `main` change.
- Verification: 15/15 tests; typecheck/build pass; static export includes 12 route modules and all dynamic detail outputs; `out/resume.pdf` intentionally absent. Automated browser checks: 174 assertions, 0 failures, 0 console/page errors across 12 routes at 1280/390 plus reduced-motion/focus checks. Screenshots and `docs/phase1/screenshots/checklist.md` are in the worktree. Pixel-level visual review remains unavailable in this environment; the checklist is DOM/layout-based and screenshots are provided for human review.
- Remaining risk: historical Git exposure remains; the public history still contains earlier blobs. That requires a separate founder decision and is not fixed by this uncommitted worktree.
