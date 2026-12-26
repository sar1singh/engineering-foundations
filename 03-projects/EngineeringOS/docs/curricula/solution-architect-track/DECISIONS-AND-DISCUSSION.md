# Decisions and Discussion — Preserved Context

This file preserves the essential decisions and reasoning from the conversation that led to this curriculum, plus decisions made during the EngineeringOS integration.

## Why this curriculum was requested

The learner wanted a well-structured Solution Architect curriculum because it was unclear where to start. The concern was not simply finding more resources; it was knowing the correct sequence and having a practical path from the first topic through advanced architecture.

The learner specifically asked whether Solution Architect preparation means drawing diagrams or actually building and deploying AWS applications. The agreed answer is **both, with different levels of implementation depending on the topic**:

- Architecture topics require diagrams, requirements, trade-offs and decision records.
- Cloud/platform topics require hands-on AWS configuration and validation.
- End-to-end projects require building, deploying, observing, securing and explaining a workload.
- Not every topic requires a full application, but every important topic should have practical evidence.

## What the requested course must contain

The five-level syllabus was requested in a detailed, ready-for-EngineeringOS format, including:

- Individual topic sequence and prerequisites.
- Detailed learning outcomes.
- Free learning resources.
- Step-by-step AWS lab instructions where relevant.
- Expected outputs and evidence.
- Estimated time.
- Interview questions.
- Practical assignments and architecture portfolio work.

## Repository audit findings

The GitHub repository is `sar1singh/engineering-foundations`. The Solution Architect ZIP was not present in the repository at the time of inspection.

EngineeringOS is already a substantial career-transformation product. Its stated loop is:

`Current State → Target Role → Capability Graph → Roadmap Projection → Daily Missions → Topic Readiness → Interview Readiness → Offer Readiness`

The existing Master Syllabus is intended to own canonical topic identity and metadata. Role roadmaps should be projections from that syllabus, not duplicate topic stores.

Existing areas already cover parts of AWS, HLD, system design, LLD, security, labs, learning resources and readiness. Therefore the new curriculum must be reconciled with existing topic IDs before new topics are added.

## Agreed integration approach

- Preserve existing code and the canonical Master Syllabus.
- Add the curriculum under `docs/curricula/solution-architect-track/`.
- Map curriculum modules to existing topic IDs; create only missing topics.
- Extend existing AWS and system-design content rather than creating a parallel course engine.
- Keep the five-level docs as the human-readable learning reference.
- Connect each module to the existing EngineeringOS flow: `Topic → Learn → Practice → AWS Lab → Submit Evidence → Interview Assessment → Readiness`.
- Use a separate recovery branch and a pull request; do not modify `main` directly for curriculum work.
- Inspect generated or temporary tracked files before changing repository hygiene. Do not blindly delete them.

## Decisions made during integration

1. **The ZIP is an immutable source artifact.** It is preserved byte-for-byte under `source/` with a SHA-256 and a file inventory in `SOURCE-MANIFEST.md`. Working copies live beside it.
2. **Docs are the human reference; TypeScript is the app data.** The five levels and labs stay in Markdown for reading; `src/data/syllabus/solution-architect-track.ts` drives `/architect-track` so the app can compute “start here” without duplicating prose.
3. **No new Master Syllabus topics in this branch.** Eleven new topic IDs are proposed in `CURRICULUM_MAPPING.md` for a follow-up publication, avoiding unverified content and duplicate IDs.
4. **Existing labs are reused where they exist.** `lab-aws-vpc-two-az-foundation`, the ECS/blue-green lab, the API Gateway lab, the Step Functions lab and the CI/CD/blue-green lab are referenced from `AWS-LAB-CATALOG.md`. New labs (IAM, S3, DynamoDB, SQS, optional RDS) are proposed with the same `EnrichedHandsOnLab` shape.
5. **`/architect-track` is database-free.** It renders from static track data and links to `/syllabus/[slug]` where topics exist. This avoids a live Prisma dependency for the track page and makes the next-step logic testable.
6. **Progress is local for now.** The track stores per-topic/dimension progress in the browser until the server-side progress repository is extended. This is explicitly labelled, not presented as server-synced readiness.
7. **`main` protection for curriculum work.** The curriculum is committed on `curriculum/solution-architect-track` and delivered as a PR. The user separately asked to push the `04-portfolio` migration to `main`; that was committed as `d32cc3b`, separate from curriculum work.
8. **The prior 403 is historical.** The ZIP's `DISCUSSION-AND-DECISIONS.md` recorded a GitHub write failure (HTTP 403). At integration time, `gh` was authenticated with `repo` scope and pushes succeeded. The limitation is retained only as historical context.

## Learner's immediate starting point

Start at Level 1, Module 1: Architecture Foundations. The first task is a URL-shortener requirements document with 5 functional requirements, 5 measurable NFRs, two diagrams, and a request trace with failure points. Do not begin with advanced AWS services or attempt to implement all five levels at once.

See `START-HERE.md` for the diagnostic and the seven-day plan.