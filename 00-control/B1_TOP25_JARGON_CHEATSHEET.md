# B1 ARCHITECT — TOP 25 DAILY-USE JARGON CHEAT SHEET (PLAIN ENGLISH)
> **Owner:** Sarwan Singh | **Sole Source of Truth:** [MASTER_ARCHITECT_SYLLABUS.md](MASTER_ARCHITECT_SYLLABUS.md)  
> **Rule:** Interviewers do **NOT** quiz you like a dictionary on 80 buzzwords. Explaining a concept clearly in plain English passes; dropping a buzzword you can't defend fails. Know ONLY these **25 everyday terms** cold so you never freeze when a panelist says them.

---

## Group 1 — Architecture Docs, Planning & Business (7)

| # | Term | Plain-English Meaning | How You Use / Hear It in B1 |
|---:|---|---|---|
| 1 | **`FR` vs. `NFR`** | **Functional Requirement** = *what* the system does (get a quote, wire payout). **Non-Functional Requirement** = *how well* it works (speed, uptime, security, 6-mo deadline, cost). | Separate MVP FRs from Phase 2, and quantify NFRs into a visible table before drawing boxes. |
| 2 | **`ASR`** *(Architecturally Significant Requirement)* | The 3–4 requirements that actually force major structural decisions (e.g., *"6-mo MVP"*, *"5–10 new device types/mo"*, *"US now, Canada in 3 yrs"* — not UI colors). | *"The 3 ASRs driving my design are the 6-month deadline, monthly device rule changes, and low Year-1 traffic."* |
| 3 | **`SAD` vs. `SARR`** | **`SAD`** (*Solution Architecture Document*) = blueprint for building a system. **`SARR`** (*Solution Architecture Assessment Report*) = audit report listing an existing system's risks & fixes. | EPAM's two core SA deliverables; know what sections go inside each. |
| 4 | **`ADR`** *(Architecture Decision Record)* | Short 1-page record of a key decision: *Context → Decision → Trade-Off (Gain vs. Sacrifice) → Rejected Alternative*. | Present max 3 core ADRs in your workshop, with 1 alternate ready if the panel pushes back. |
| 5 | **`C4` (`L1`, `L2`, `L3`)** | Zoom-level diagrams (like Google Maps): **`L1` Context** (users + external systems), **`L2` Container** (apps, DBs, queues), **`L3` Component** (modules inside one app). | Always bring `L1` + lean `L2` upfront; never cram all 3 levels into one messy slide. |
| 6 | **`WBS`** *(Work Breakdown Structure)* | Breaking a project (e.g., 6-month MVP) into phased milestones, workstreams, and rough weeks/team size so leadership knows *how* it gets built. | Keep a 5-line 6-month milestone WBS ready in your Announced View Menu. |
| 7 | **`TCO` vs. `ROI`** | **`TCO`** (*Total Cost of Ownership*) = build + cloud + maintenance cost over years. **`ROI`** (*Return on Investment*) = business value earned vs. cost spent. | Speak `TCO`/`ROI` whenever the CFO asks why you chose managed cloud or buy-vs-build. |

---

## Group 2 — Reliability, Scale & Releases (5)

| # | Term | Plain-English Meaning | How You Use / Hear It in B1 |
|---:|---|---|---|
| 8 | **`SLA` / `SLO` / `SLI`** | **`SLI`** = actual measured metric (`99.92%` success); **`SLO`** = internal target (`99.9%`); **`SLA`** = external legal promise (`99.5%`, always looser than SLO). | Don't promise `99.999%` SLA for a business-hours MVP; compute composite SLA across serial hops. |
| 9 | **`RPO` vs. `RTO`** | **`RPO`** (*Recovery Point Objective*) = max data loss allowed (e.g., 5 mins). **`RTO`** (*Recovery Time Objective*) = max downtime allowed to recover (e.g., 15 mins). | Lowering RPO/RTO toward zero multiplies AWS multi-region cost exponentially. |
| 10 | **`Idempotency`** | Safely retrying the exact same request twice (e.g., wire payout or order create) executes the action only **once**, using a unique `Idempotency-Key`. | Mandatory for every payment, webhook, and async queue consumer. |
| 11 | **`Circuit Breaker`** | Stops calling a failing external API for a cooldown window (`Closed → Open → Half-Open`) so slow timeouts don't exhaust threads and crash your server. | Pair with timeouts, retries + jitter, and graceful fallback. |
| 12 | **`Blue-Green` / `Canary` / `Feature Flags`** | Zero-downtime release methods: **Blue-Green** swaps two full environments; **Canary** shifts `5% → 100%` traffic gradually; **Feature Flags** toggle behavior at runtime without redeploying. | Always pair with **Expand-and-Contract** DB migrations so rollbacks don't break schema. |

---

## Group 3 — Messaging, Data & Concurrency (6)

| # | Term | Plain-English Meaning | How You Use / Hear It in B1 |
|---:|---|---|---|
| 13 | **`Sync` vs. `Async`** | **Sync** = caller waits for immediate response (REST). **Async** = drop message in queue (`SQS`) and return fast while a worker processes it in the background. | Use Async for slow/flaky third-party calls (shipping labels, payouts, emails) so external outages don't break user flow. |
| 14 | **`DLQ`** *(Dead Letter Queue)* | Side queue where repeatedly failing / malformed ("poison") messages move after `N` retries so they don't block normal traffic forever. | Always draw `+ DLQ` next to `SQS` and explain alerting + safe replay. |
| 15 | **`Transactional Outbox`** | Save your DB change AND an *"event to publish"* row inside the **same** DB transaction, then let a worker/CDC publish it to `SQS`/`Kafka` — prevents DB and queue going out of sync on crash. | Use whenever a panelist asks *"What if DB save succeeds but `SQS.send()` crashes?"* |
| 16 | **`CQRS`** *(Command Query Responsibility Segregation)* | Separating heavy **reads** (search index or reporting read replica) from **writes** (main transactional DB) so heavy employer/BI reports never slow down live users. | Classic solution for *KB Online Training SaaS LMS* B2B reporting. |
| 17 | **`CAP Theorem`** | When a network partition occurs in a distributed datastore, you choose **Consistency** (error/block rather than serve stale data) OR **Availability** (serve possibly stale data). | Catalog browsing tolerates eventual consistency (`AP`); financial payouts/holds need strong consistency (`CP`). |
| 18 | **`Optimistic` vs. `Pessimistic Locking`** | **Optimistic** = check version/condition at write time (`DynamoDB ConditionExpression` or `WHERE version = $v`) and fail on collision. **Pessimistic** = lock the DB row upfront (`SELECT FOR UPDATE`). | Use Optimistic for low/moderate contention (fast, no deadlocks); also know **Write Skew** (two transactions reading overlapping state and writing different rows under Snapshot Isolation). |

---

## Group 4 — Architecture Styles & Migration (3)

| # | Term | Plain-English Meaning | How You Use / Hear It in B1 |
|---:|---|---|---|
| 19 | **`Modular Monolith`** | One deployable app with strict internal module boundaries (no cross-module table joins) — fastest for a 6-month MVP, clean seams to extract services later. | Default B1 winner over premature microservices when Year-1 traffic is low (`<10 RPS`). |
| 20 | **`EDA`** *(Event-Driven Architecture)* | Independent components react asynchronously to state-change events (`OrderInspected`). **Broker** = decentralized pub/sub; **Mediator** = central workflow orchestrator. | Decouples producers from consumers; trade-off is eventual consistency and harder distributed tracing. |
| 21 | **`Strangler Fig` + `ACL`** | Replacing a legacy monolith slice-by-slice behind a routing proxy (**Strangler Fig**) using an **Anti-Corruption Layer (`ACL`)** translator so legacy mess doesn't leak into your clean new code. | Default pattern for legacy modernization (KB Page 8 Tax App) alongside Cloud `6 Rs`. |

---

## Group 5 — Cloud, Security & GenAI (4)

| # | Term | Plain-English Meaning | How You Use / Hear It in B1 |
|---:|---|---|---|
| 22 | **`VPC` / `Private Subnet` / `VPC Endpoint`** | Your isolated AWS network (`VPC`), hiding apps & DBs off the public internet (`Private Subnet`), talking privately to S3/DynamoDB without paying NAT Gateway data charges (`VPC Endpoint`). | Must-know 5-minute Deployment View basics + easy AWS FinOps win. |
| 23 | **`OAuth2` / `OIDC` (`SSO` / `PKCE`)** | Delegating login to an Identity Provider like Keycloak (**`OIDC`** = authentication / *who you are*; **`OAuth2`** = authorization / *what you can access*; **`PKCE`** = secure flow for browser SPAs). | For public kiosks, NEVER put a `Client Credentials` secret in browser JS — use Anonymous Quote + **Device Authorization Grant** or a **BFF** (Backend-for-Frontend). |
| 24 | **`Valet Key`** *(Pre-Signed URL)* | Issuing a short-lived, scoped S3 upload/download link so clients push heavy photos/videos straight to object storage instead of choking your API server. | Use for *Going Green* inspection photos and *LMS* lecture video uploads. |
| 25 | **`RAG` + `Guardrails` / `Prompt Injection`** | **`RAG`** (*Retrieval-Augmented Generation*) = retrieve authorized company docs (using **pre-retrieval RBAC/ACL** filters!) and pass them to an LLM so it answers from real facts. **`Guardrails`** = input/output filters blocking PII leaks and malicious text trying to hijack instructions (**Prompt Injection**). | Always evaluate whether deterministic code beats AI before adding an LLM. |

---

## Skip-Tier Buzzwords (Do NOT Volunteer Unless a Panelist Brings Them Up!)
`PACELC` · `TMR / Voting` · `Leaky Bucket Counter` · `HATEOAS` · `RRF` · `Space-Based Architecture` · `MACH` · `Data Mesh` · formal `ADD / ATAM` academic labels.  
*(If asked, give a 1-sentence plain-English answer — never stuff them into your opening pitch.)*
