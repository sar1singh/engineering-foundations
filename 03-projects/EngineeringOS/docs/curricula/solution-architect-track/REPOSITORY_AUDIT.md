# Repository Audit — EngineeringOS vs Solution Architect Curriculum

**Audit date:** 2026-12-26
**Repository:** `sar1singh/engineering-foundations`
**Audited commit:** `8e614ea` (before this work) → `d32cc3b` (after the portfolio commit, still before curriculum files)
**Branch:** `curriculum/solution-architect-track`
**Scope:** `03-projects/EngineeringOS/` only. The rest of the monorepo was not modified.

> Every claim below is tied to a path in the repository. Where a claim is about absence, it was checked with a file search rather than assumed.

---

## 1. Current architecture overview

EngineeringOS is a Next.js 16 (App Router) + TypeScript application with:

- **Rendering/UI:** React Server Components where data is loaded server-side, Tailwind/shadcn-style tokens (`eo-*` classes), `recharts` for charts, `reactflow` for the topic graph.
- **Data:** Prisma with a topic repository (`src/lib/repositories/prisma-topic-repository.ts`) behind a service facade (`src/lib/services/syllabus-service.ts`); `src/lib/providers/app-services.ts` exposes `syllabusService`, progress, readiness, and interview services.
- **Persistence:** Prisma schema in `prisma/`, with a seed script (`prisma/seed.ts`). `prisma/*.db*` is gitignored.
- **Quality gates:** 19 Vitest contracts under `src/lib/quality/` (phase 46 through 70 plus role/product/syllabus contracts), ESLint, `tsc --noEmit`, Playwright E2E (`tests/e2e`).
- **Scripts:** `dev`, `build`, `start`, `lint`, `test` (vitest run), `test:quality`, `test:e2e`, `typecheck`, `smoke:mock`, `smoke:prisma`, `db:verify-target`.

**Intended learning loop** (per `docs/MASTER_SYLLABUS_MODEL_V2.md` and the EngineeringOS continuation context):

```
Current State → Target Role → Capability Graph → Roadmap Projection → Daily Missions
→ Topic Readiness → Interview Readiness → Offer Readiness
```

The implementation is a projection: the Master Syllabus owns topic identity, role roadmaps and daily missions are derived, and readiness is scored from progress signals. This is the correct place to attach the new curriculum — as a track projection, not as a second content store.

## 2. Existing syllabus structure

`src/data/syllabus/` contains the topic modules (verified by scanning for `slug` fields):

| File | Topic count | Coverage |
|---|---|---|
| `aws-topics.ts` | 8 | `iam`, `ec2`, `s3`, `rds`, `vpc`, `lambda`, `sqs-sns`, `dynamodb` |
| `database-topics.ts` | 18 | SQL fundamentals, indexes, query tuning, MVCC, locks, partitioning, replication, MongoDB, Redis |
| `hld-case-studies.ts` | 13 | URL shortener, chat, feed, booking, payment, notification, search/autocomplete, file storage, observability, checkout, ride-sharing, video streaming, rate limiter |
| `strategic-roadmap-topics.ts` | 12 | `cs-os-networking-foundations`, `consistency-availability-tradeoffs`, `build-buy-cost-reliability-tradeoffs`, case studies, portfolio/career items, AI learning |
| `performance-topics.ts` | 4 | `profiling-bottlenecks`, `load-testing-capacity`, `observability-slo-tracing`, `caching-performance` |
| `security-topics.ts` | 4 | `security-threat-modeling`, `oauth-oidc-jwt`, `sessions-csrf-xss`, `ssrf-secrets-injection` |
| DSA/JS/Node modules | 20+ | Arrays/strings/hashing, two pointers, sliding window, trees, graphs, heaps, dynamic programming, closures, promises, event loop, memory, streams, error handling, validation, logging, config |

Additional content enrichment lives in `src/data/content/enriched-*.ts` and adds beginner/deep explanations, interview frequency, prerequisites, role relevance, design capstones, and hands-on labs.

`src/data/syllabus/role-learning-roadmaps.ts` defines four role roadmaps: `backend-senior-engineer`, `solution-architect`, `staff-principal-engineer`, `engineering-manager`. The Solution Architect roadmap contains 26 topic slugs across four focus blocks (core primitives → Well-Architected HLD building blocks → workflow/security/operations → architecture case studies).

`src/data/learning-graph.ts` derives topic relations from the topic set, so prerequisite edges exist for topics that declare them; the track needs its own explicit level/module/prerequisite model because the existing graph is topic-level, not level-level.

## 3. Existing AWS curriculum

- Eight core AWS topics in `aws-topics.ts` with definition, mental model, theory, a text architecture note, three practice problems (easy/medium/hard), interview questions, common mistakes, production use cases, revision prompts, review prompts, and references.
- Enriched AWS content (`src/data/content/enriched-aws-content.ts`) adds beginner/deep explanations, prerequisites, `skipForNow`, role relevance, estimated minutes, interview frequency, design capstones, and hands-on labs for eight topic slugs: `vpc`, `ecs-eks`, `backup-dr`, `api-gateway`, `step-functions`, `route-53`, `cloudfront`, `ci-cd-blue-green-canary`.
- Those labs use the `EnrichedHandsOnLab` shape: `id`, `title`, `goal`, `sourceRefs`, `scenario`, `steps` (≥4), `iacSnippet` (>80 chars), `validation` (≥3), `cleanup` (≥2), `safetyNotes` (matched by the Phase 63 contract against sandbox/production/secret/rollback language).
- System-design case studies (`hld-case-studies.ts`) cover 13 systems, which overlaps with Level 3 case-study work.
- AWS cost/operations concepts appear as topics in the Solution Architect roadmap (`multi-az`, `autoscaling`, `route-53`, `cloudfront`, `elasticache`, `api-gateway`, `step-functions`, `ecs-eks`, `kms`, `cloudtrail`, `backup-dr`, `cost-optimization`), mostly with enriched content rather than first-class topic modules in `aws-topics.ts`.

**Gap:** only 8 of the 26 Solution Architect roadmap slugs have dedicated lab content. IAM, EC2, S3, RDS, DynamoDB, SQS/SNS, and the HLD/governance/cost topics have no hands-on lab attached.

## 4. Existing system design curriculum

- 13 HLD case studies with their own data shapes, plus `system-design-round-strategy` and `coding-round-strategy` interview topics.
- Performance topics cover load testing/capacity, SLOs/tracing, caching performance, and profiling.
- Database topics cover modelling, indexing, replication, and partitioning.
- `strategic-roadmap-topics.ts` adds `consistency-availability-tradeoffs` and `build-buy-cost-reliability-tradeoffs`.

**Gap:** there is no explicit HLD *method* artifact (requirements → NFRs → capacity → components → failures → ADRs), no ADR template/registry, no capacity-estimation worksheet, and no case-study rubric. The ZIP's Level 3 addresses exactly this, so it should be added as guidance and a small structured dataset, not as 13 duplicate case studies.

## 5. Existing labs and practical assignments

- 8 enriched AWS labs (see §3) with steps, IaC sketch, validation, cleanup, and safety notes.
- `src/components/labs/LabCompletionControls.tsx` exists for lab completion state.
- `src/app/syllabus/[topicId]/page.tsx` renders learn/solution/code/practice/interview/review/references sections and wires `LabCompletionControls`, `CodeRunnerWorkbench`, `SyllabusResponseForm`, and `TopicCompletionForm`.
- Practice tasks (`src/data/practice-tasks.ts`) include runnable DSA tasks with starter code and visible test harnesses.
- The Phase 63 contract enforces minimum lab depth for the five requested AWS lab topics.

**Gap:** lab evidence is not tied to a curriculum track, there is no lab catalog with cost/cleanup/evidence metadata at track level, and no route that lists “labs for my current level”.

## 6. Existing learning progress and readiness implementation

- `src/lib/quality/phase-46-readiness-contract.test.ts` and `phase-48-learner-state-contract.test.ts` pin readiness/learner-state behaviour.
- `src/data/founder-beta/readiness-rules.ts` and `daily-missions.ts` implement founder-mode readiness rules and missions.
- `src/app/today/page.tsx` is a founder-experience cockpit; it currently uses mock data (`answerBuilders`, `crashCourseModes`, `interviewRounds`, `weakAreaRepairs`) and a static readiness calculation, not persisted track progress.
- Progress is persisted through the progress repository and surfaced on `/progress`, `/topics/[topicId]`, and `/syllabus/[topicId]`.

**Gap:** no “what should I study today” engine that combines target role + level + prerequisites + readiness + available time + pending labs. The `/today` page’s static content is a demo, not the Solution Architect track recommendation.

## 7. Existing gaps against the mission

1. No five-level track (Foundations → Distributed Systems → HLD → AWS → Enterprise) and no level gates.
2. No per-topic prerequisites for the track; the existing graph is topic-level and does not express “start here”.
3. No `START-HERE.md`, no seven-day plan, no diagnostic.
4. No lab catalog with cost/safety/cleanup metadata at track level; 18 of 26 Solution Architect topics lack labs.
5. No evidence model that distinguishes knowledge / practice / implementation / interview for track topics.
6. No daily recommendation that uses the track, level, prerequisites, and available study time.
7. No source manifest or preservation record for the attached ZIP.
8. No curriculum-to-application mapping document, so duplication risk is unmanaged.
9. `/today` is demo/mock content and does not reflect the track.

## 8. Duplicate or overlapping topics

| Overlap | Existing home | Track treatment |
|---|---|---|
| AWS core services | `aws-topics.ts` (8) + enriched content | Reuse slugs; L4 modules map to them; do not re-teach definitions |
| HLD case studies | `hld-case-studies.ts` (13) | L3 uses 4–5 as the required set; reference existing case studies instead of new ones |
| Distributed systems | `consistency-availability-tradeoffs`, `build-buy-cost-reliability-tradeoffs`, database replication/partitioning | Reuse; L2 adds reasoning depth and ADRs, not new topic pages |
| Security | `security-threat-modeling`, `oauth-oidc-jwt`, `ssrf-secrets-injection`, `sessions-csrf-xss` | Reuse; L2/L5 add threat-model and control-matrix artifacts |
| Observability | `observability-slo-tracing`, `load-testing-capacity`, `caching-performance` | Reuse; L4 adds CloudWatch/alert evidence |
| Networking | `cs-os-networking-foundations` | Reuse for L1 Module 2 |
| DSA | DSA phase modules | Optional/deferred for SA track; not a prerequisite for architecture decisions |

## 9. Stale or conflicting documentation

- `DISCUSSION-AND-DECISIONS.md` (inside the ZIP) records a GitHub write failure (`403 Resource not accessible by integration`). That was true at the time the ZIP was authored. It is now resolved: `gh` is authenticated with `repo` scope and pushes to `main` succeed. The statement is retained only as historical context in `DECISIONS-AND-DISCUSSION.md`.
- The ZIP `README.md` says “Proposed location” for the curriculum directory. That proposal is now implemented; the word “proposed” is obsolete in the working copy.
- `docs/IMPLEMENTATION_STATUS.md` (1,378 lines) is a large historical status document. It was not edited; this integration adds a canonical status note and points to it as historical rather than rewriting it.
- Several `*_PLAN`/`*_AUDIT` documents are snapshots. They are not contradictions of this work, but they are not canonical either. `MASTER_SYLLABUS_MODEL_V2.md` (2026-06-04) is the canonical syllabus model.

## 10. Repository hygiene

- 649 tracked files at audit time.
- `.gitignore` covers `.next/`, `prisma/*.db*`, `.env*`, logs, `*.tsbuildinfo`, and `/src/generated/prisma`.
- `test-results/.last-run.json` is tracked despite being a Playwright run artifact. It was **not** deleted. Recommendation: ignore it and `git rm --cached` it in a separate hygiene PR, after confirming no one relies on it.
- `04-portfolio/_archive/sarwanlabs-astro-decap` is a nested git repository on disk and was deliberately left out of the commit (gitlink would not carry its contents). It remains untracked.
- `04-portfolio/index.html` was deleted and replaced by `04-portfolio/lab-hub/`; that change was committed and pushed to `main` as `d32cc3b` at the user’s instruction. `04-portfolio/_archive/legacy-static/` preserves the prior static build.
- No secrets, `.env` files, or credentials were added. The ZIP contains only Markdown.

## 11. Integration recommendations

1. Keep `MASTER_SYLLABUS_MODEL_V2.md` as canonical; add the track as a **projection layer** under `docs/curricula/solution-architect-track/`.
2. Put the five levels, modules, prerequisites, labs, projects, and the seven-day plan in structured TypeScript (`src/data/syllabus/solution-architect-track.ts`) so the app can render “next up” without duplicating prose.
3. Map to existing slugs first; add new topic IDs only for genuine gaps (HLD method/ADR, capacity estimation, HA/DR strategy, landing-zone governance, cost model, migration/modernisation, security architecture, architecture leadership). Publish them to the syllabus in a follow-up, not in this branch.
4. Reuse the eight existing enriched labs; add lab content for `iam`, `ec2`, `s3`, `rds`, `dynamodb`, `sqs-sns` in a follow-up phase with the same `EnrichedHandsOnLab` shape.
5. Extend `/today` with a track-aware recommendation once the track data and progress hooks exist; keep the founder cockpit for the founder mode.
6. Add a track page (`/architect-track`) that is data-driven and works without a live database, linking to existing syllabus pages where the slug resolves.
7. Add tests for data integrity: level order, unique IDs, prerequisite closure, required lab fields, seven-day plan completeness, and mapping slugs against the known topic set.