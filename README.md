# Engineering Foundations — External-First Software & Cloud-AI Architect System
> **Mode (Locked 2026-12-08):** **External-First Architect Campaign** (one internal track paused in `DRAFT`; verified **60-day official notice** for both grades) | **Owner:** Sarwan Singh

## Active External-First 2-Hop Priority
1. **Hop 1 (NOW — Days 1–14 Prep → Day 15 Warm-Ups → Days 30–60 Offers):** External Software / Cloud-AI Solutions Architect or Architecture-heavy Lead Backend switch (target band held privately; `UNVERIFIED`), backed by the **4-Sheet Cheat Kit** + **3 Focused Production-Grade Micro-Demos** deployed under **SarwanLabs**.
2. **Hop 2 (12–18 Months Post-Hop 1):** Senior/Principal Architect or Global US Remote EOR at a materially higher band (held privately, `UNVERIFIED`).
3. **Fallback track (paused):** an internal senior-track application held in `DRAFT` with the same 60-day notice; non-reusable internal documentation; first-redundancy risk noted. Reference only.

---

## Canonical Control Files (Start Here)
| File | Purpose |
|---|---|
| [docs/phase0/AUDIT_AND_SPEC.md](docs/phase0/AUDIT_AND_SPEC.md) | Phase 0 audit, target architecture, phased backlog, and first-mission DoD. |
| [00-control/DESIGN_PATTERNS_AND_DIAGRAMS_CHEATSHEET.md](00-control/DESIGN_PATTERNS_AND_DIAGRAMS_CHEATSHEET.md) | **Cheat Sheet #2:** SOLID in TypeScript, Top 12 real-world GoF & Distributed patterns, and C4/Sequence/State/Deployment diagram guide. |
| [00-control/CLOUD_INFRA_AND_DISTRIBUTED_CHEATSHEET.md](00-control/CLOUD_INFRA_AND_DISTRIBUTED_CHEATSHEET.md) | **Cheat Sheet #3:** SQS vs Kafka, Lambda vs ECS vs K8s, SQL vs DynamoDB vs Redis, AWS VPC/KMS/DR, Grafana & **2026 AI-Era Code Review Rubric**. |
| [00-control/GENAI_ARCHITECT_2026_CHEATSHEET.md](00-control/GENAI_ARCHITECT_2026_CHEATSHEET.md) | **Cheat Sheet #4:** Prompt vs RAG vs Fine-Tuning, Pre-Retrieval ACL RAG, LLM Gateway, HITL Agents, MCP & CI Evals. |
| [00-control/AWS_PLATFORM_BASELINE.md](00-control/AWS_PLATFORM_BASELINE.md) | SarwanLabs AWS baseline: one MFA admin, no Organization, S3 state, static site, Directus on Fargate + RDS, serverless demos, budgets/backups |

---

## Repo Structure (Zero Duplication Boundary)
```text
00-control/                  -> Active 4-Sheet Cheat Kit, AWS platform baseline, and the Phase 0 audit/spec
01-learning/                 -> Study notes & architecture diagrams (C4, Sequence, State)
02-practice/                 -> TypeScript SOLID/concurrency drills & live production RCA notes
03-projects/                 -> The 3 Frozen Production-Grade Micro-Demos (Demo 1 Booking, Demo 2 Outbox/Grafana, Demo 3 ACL RAG/Gateway)
04-portfolio/                -> SarwanLabs personal portfolio & upload-ready Resume PDF
apps/                        -> Reserved for sandboxed apps (nothing confidential; bootstrap lives in envs/bootstrap)
99-archive/                  -> Deprecated material
```
*(Career strategy, `RESUME_MASTER.md`, and `LINKEDIN_UPGRADE_2026.md` live cleanly in `lifeos-hq/01-career/`.)*

## Non-Negotiable Confidentiality & Scope Rules
- **Local-only raw reference directory:** git-ignored and strictly local; never committed.
- **NDA Hygiene:** Public demos, portfolio (`sarwanlabs.*`), and resume MUST use 100% original non-confidential scenarios — NEVER name a current employer or client publicly or publish internal KB cases, training slides, client materials, or internals.
- **Frozen Syllabus Rule:** Ship **Demo 1 → Demo 2 → Demo 3** + **4 Cheat Sheets** first; zero new side-app scope (`PaisaVault`, `ThinkLate`) until Hop-1 offer is signed.
