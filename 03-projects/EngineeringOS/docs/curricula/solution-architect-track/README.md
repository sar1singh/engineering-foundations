# Solution Architect Track — EngineeringOS

**Purpose:** a structured, evidence-based path from Lead Backend Engineer to Solution Architect / Cloud Solution Architect readiness.

This curriculum answers one question at every step: **What should I study next, what should I do with it, and how do I know I am ready to move on?**

It is a learning path, not a replacement for EngineeringOS's canonical syllabus model. The curriculum provides sequencing and practical instructions; EngineeringOS's existing topic graph, topic IDs, missions, resources and readiness model remain the application source of truth.

## Start here

Read `../../../START-HERE.md` (from the EngineeringOS root: `03-projects/EngineeringOS/START-HERE.md`). It gives the diagnostic, the seven-day plan, and the exact first task.

**Default first topic:** Level 1 → Module 1 → Architecture Foundations (3 × 60 minutes). Begin with a URL-shortener requirements document and two diagrams. Do not deploy AWS resources on day one.

## The five levels

| Level | Focus | Exit evidence |
|---|---|---|
| 1 | Foundations: architecture vocabulary, networking, Linux, backend, databases, cloud basics | Explain and diagram a small production service; understand core networking and data concepts |
| 2 | Distributed systems and backend architecture | Design resilient APIs and asynchronous workflows; explain consistency, retries, idempotency and failure handling |
| 3 | High-Level Design and architecture decision-making | Produce complete HLDs, NFRs, capacity estimates, trade-offs and ADRs for common systems |
| 4 | AWS Solution Architecture and hands-on implementation | Build, secure, observe and deploy a production-style AWS workload with evidence |
| 5 | Advanced / enterprise architecture | Defend multi-account, multi-region, migration, governance, DR, security and cost decisions; complete a capstone |

Detailed content: `LEVEL-1-FOUNDATIONS.md` through `LEVEL-5-ADVANCED-ENTERPRISE-ARCHITECTURE.md`.

## Recommended pace

Baseline: approximately 9 hours/week (about 1 hour on weekdays and 4 hours across the weekend). If only 6–7 hours are available, keep the sequence and extend the calendar. Do not skip prerequisites to meet a date.

- Weekdays: one focused learning/practice block.
- Weekend: one longer lab or design exercise, then a short review.
- Every week: produce at least one tangible artifact.
- Every fourth week: review weak areas and revisit failed explanations.

Indicative total: 24–32 weeks depending on depth, existing knowledge and lab pace. This is not a promise of interview readiness; readiness is evidence-based.

## Completion rule

A topic is complete only when all applicable dimensions are evidenced:

- **Knowledge:** explain the concept without reading notes.
- **Practice:** solve a scenario or exercise.
- **Implementation:** complete a lab or code task where relevant.
- **Interview:** answer a representative question clearly, including trade-offs.
- **Evidence:** save diagram, code, configuration, test output, cost estimate or written decision.

A video watched or article read is not completion.

## Repository integration contract

1. Preserve the existing Master Syllabus and canonical topic IDs.
2. Map each curriculum module to existing topics before creating new topics (`CURRICULUM_MAPPING.md`).
3. Add only genuinely missing topics; do not duplicate AWS, HLD, security, database or distributed-systems content.
4. Keep curriculum sequencing in these docs; keep app-ready structured data in `src/data/syllabus/solution-architect-track.ts`.
5. Every AWS lab has prerequisites, cost/safety controls, steps, validation, cleanup and evidence (`AWS-LAB-CATALOG.md`).
6. Never leave billable AWS resources running. Use budgets and teardown checklists.
7. The original ZIP is preserved unchanged under `source/` and recorded in `SOURCE-MANIFEST.md`.

## Career target and context

This track is intended for an experienced backend engineer (Node.js / AWS) targeting Solution Architect or Cloud Solution Architect roles in product companies and GCCs. It prioritises architecture reasoning, hands-on AWS credibility, communication and interview proof. It is not a beginner programming course and does not replace DSA, leadership or behavioural preparation required by a specific hiring loop.

See `DECISIONS-AND-DISCUSSION.md` for the context and decisions behind this curriculum.