# MASTER ARCHITECT SYLLABUS — EPAM B1 SOFTWARE ARCHITECT (`SwA`) SOLE SOURCE OF TRUTH
> **Owner:** Sarwan Singh (EPAM Grade A4 Lead Software Engineer, 10+ yrs, Node.js / TypeScript / AWS | Current Fixed CTC: `₹40 LPA` | Holds SAS Self-Paced badge & Anthropic Claude Certified Architect – Associate)  
> **Status:** **ONLY Canonical Source of Truth** (Self-Paced, Readiness-Gated — zero hardcoded calendar deadlines)  
> **Target Track (Stage 1):** **EPAM B1 Software Architect (`SwA`)** — Portal Discipline: `Solution Architecture.Software Architecture`  
> **Execution Roadmap:** [PLAN_4_MONTH.md](PLAN_4_MONTH.md) *(Self-Paced Readiness-Gated — stay in `DRAFT` until ready for a 7–10 day panel)*  
> **Private Local Raw Reference Vault (Git-Ignored):** [b1-raw-references/README.md](b1-raw-references/README.md)

---

## 1. Non-Negotiable Operating Laws

1. **Strictly Linear Priority (Zero Contamination of Earlier Stages):**
   - **Stage 1 (NOW — 100% Focus):** Pass **EPAM B1 Software Architect (`SwA`)** first. Keep portal request in `DRAFT` until all Bare-Minimum Pre-Submit Readiness Gates in [PLAN_4_MONTH.md](PLAN_4_MONTH.md) pass.
   - **Stage 2 (Hop 1 — Unlocks ONLY After Clearing B1):** External switch to Software / Solution / GenAI Architect (Non-FAANG high-band trajectory targeting `₹75–80L` fixed stretch — `UNVERIFIED` until 5-JD validation) with 2 Evident Hands-On GenAI PoCs — tracked in [STAGE2_STAGE3_SCALING.md](STAGE2_STAGE3_SCALING.md). *(Single fallback exception: if after clicking `SUBMITTED` EPAM confirms an unexpected 2–3+ month queue AND all B1 readiness gates are passed, Stage 2 skill-building/PoCs may start in parallel while keeping 1 weekly B1 maintenance mock.)*
   - **Stage 3 (Hop 2 — 18–24 Months Post-Hop 1):** Principal Architect / Principal Cloud-AI Solutions Architect / Senior EM & consulting capability — tracked in [STAGE2_STAGE3_SCALING.md](STAGE2_STAGE3_SCALING.md).
2. **Minimum Effective Architecture + Announced View Menu (Zero Fluff, Zero Silent Omissions):**
   - In a 90–100 minute panel, volunteering bloated unrequested services creates Q&A attack surface, **while hiding required views silently reads as *"didn't demonstrate"* (KB p.7 requires delivering all target-title artifacts by end of session)**.
   - **Default Upfront Visible Deliverable Set (Lean, Complete, KB-Compliant):**
     1. **C4 Level 1 (System Context):** Actors + external systems + 1 core system boundary.
     2. **Lean C4 Level 2 (Container Diagram) — Proactively Annotated:** Minimum containers forced by FRs/NFRs, with compact inline annotations showing the **Deployment boundary** (AWS Region / VPC / Private Subnets) and **Security boundary** (Keycloak OIDC / TLS / KMS / Valet Key).
     3. **Compact NFR / Quality Attribute Table with Metrics:** Quantified targets + assumptions explicitly visible upfront (never hidden).
     4. **1 Targeted Mini-LLD ONLY** for the single hardest domain mechanism (e.g., Order/Re-Quote State Machine).
     5. **1-Page ADR & Assumption Table:** Max 3 core decisions, with **1 alternate solution held ready** per ADR.
   - **Announced View Menu (Speak Aloud at Minute 14 — NEVER Stay Silent):** Explicitly announce: *"I also have detailed **Deployment, Security/STRIDE, Data Schema/Rule-Engine LLD, Cost Estimate, and 6-Month WBS** views ready—which one would you like to drill into first?"*
3. **Confidentiality & Hard Freeze on Public Content (Gate G2):**
   - **ALL public content creation** (`@wethinklate` YouTube series, channel relaunch, portfolio redesign, public PoC repos) is **FROZEN until Gate G2 (after B1 result)**.
   - **Permanent NDA Ban:** Never publish EPAM-internal KB cases, SAS Module 4 content, the *"Going Green"* assessment scenario, or Cox Automotive internals anywhere publicly.
   - **Speaking Practice Replacement:** Use **private audio / raw 1-take OBS self-explanation** (60–90s `C-I-S-T` answers, `<10m` self-presentation, and `45m` real-Cox cross-exam recordings kept strictly local).
4. **Zero-Assumption & Evidence Discipline:**
   - Ignore all pre-filled green/grey EPAM portal skill ratings. Train every competency to pass its explicit test below.
   - Where any fact, metric, or external policy is not verified from a primary source, label it **`UNVERIFIED`** instead of guessing.

---

## 2. Source Hierarchy & Source-Conflict Register

### Source Trust Hierarchy
1. **Primary (Highest Trust):**
   - Official EPAM KB PDF: *"SA Assessment process"* (`b1-raw-references/02_epam_kb_sa_assessment_process_VERBATIM.md`) — **`UNVERIFIED` AS CURRENT POLICY:** legacy PDF export may be stale; verify against live `kb.epam.com` in Step 0 before submitting.
   - Real Candidate Exam Email: *"Going Green"* (`b1-raw-references/03_going_green_candidate_assessment_email_VERBATIM.txt`).
2. **Secondary (AI-Generated, Lower Trust — KB Wins on Any Conflict):**
   - Handoff PDF (`EPAM_B1_Promotion_Assessment_Handoff_12pp.pdf`).
   - Spec PDF (`01_epam_b1_master_prompt_specification_VERBATIM.md`).
3. **Candidate Context:**
   - [RESUME_MASTER.md](../../lifeos-hq/01-career/RESUME_MASTER.md) & [CAREER_JUMP_PLAN.md](../../lifeos-hq/01-career/CAREER_JUMP_PLAN.md).

### Source-Conflict Register (Mandatory Resolution Rules)
| Conflict Area | Source A | Source B | Binding Resolution |
|---|---|---|---|
| **Session Length & Design Q&A** | KB p.6–7 (`SwA`: `1.5h`; `40m` workshop + `20m` Q&A) | Going Green email (`~100m`; `40m` workshop + `30m` Q&A) & Spec p.1 (`90m`: `45m` SAD + `45m` HLD) | Train to the **KB superset**: `2–3m` intro + `<10m` self-pres + `10m` Exp/Docs Q&A + `2m` briefing + `40m` workshop + `20–30m` design Q&A + `5m` wrap-up. |
| **24h Pre-Session Draft Submission** | KB p.7 (*"24 hours before session: Candidate shares draft deliverable(s) with Committee Head"*) | Going Green email L30 (*"You don't need to send draft solution"*) | **`UNVERIFIED` per session:** Confirm directly with Committee Head when scenario arrives; have an editable clean diagram ready 24h before regardless. |
| **Skill Proficiency Calibration** | Spec PDF p.2 (`Advanced` on Solution Arch Core, Best Practices, Documenting, FR/NFR, SW Arch Core, Scrum, Consultancy) | Handoff PDF p.5–7 (`Level 2/5` on Sol Arch skills, `Level 3/5` on SW Arch/DB/UML/Cloud, `Level 4/5` on Styles/Patterns/App Arch/SW Dev) | **Train to the higher bar** wherever Spec (`Advanced`) and Handoff (`Level 2/5`) disagree, while keeping study time locked to the B1 effort weights in Section 4. |
| **Post-`SwA` Path to `SA I` (Stage 1B)** | KB p.6 & p.8: **`SwA → SA I` is a Production-Based session** (`1.5h`, work `≤12m` old, **`≥75%` authored**, SAD/SARR + deck) | Legacy files wrongly modeled `SA I` after `SwA` as case-based (`60m+30m`, `20` Qs) | **KB wins.** Apply for `SwA` (`Solution Architecture.Software Architecture`). Page 6 `SA I → SwA` downgrade fallback is optional insurance only. Begin authoring a `≥75%`-owned Cox SAD/SARR now for future Stage 1B. |
| **Going Green Payment Method** | Email L6 (*"receive a check"*) | Email L13 (*"do not need cheque, only wire transfer"*) | Make this **Pre-Session Question #1** (single, non-compound) to PO/CTO. |
| **Cox Automotive Architecture & Metrics** | Spec PDF p.3 (`2,500 RPS`, `99.95%`, `<150ms`, `RPO=0`, `RTO<15m`, `Aurora`, `ECS Fargate`, `EventBridge`, `OpenSearch`, `ADR-01 DynamoDB vs Aurora`) | Verified Candidate Reality (`DynamoDB only`, AWS, Node/TS; NO Aurora, NO Fargate, NO EventBridge, NO OpenSearch; sync/async & `ConditionExpression` real) | **Spec PDF Cox baseline is INVALID.** Purged across control docs and quarantined in `apps/epam-b1-accelerator/`. Rebuild exclusively from real Cox wiki + CloudWatch/Grafana dashboards. |
| **Scheduling Lead Time** | Legacy KB export p.1 (`~3 months` after submission) | Candidate operating rule: scheduling can occur **`7–10` days** after `SUBMITTED` (`UNVERIFIED`) | **Ready Before Applying Law:** Stay in `DRAFT` until ready for a 7–10 day panel; verify live queue lead time on EPAM portal in Step 0. |

---

## 3. Verified Candidate Baseline & Real Artifact Pack (`REBUILD FROM WIKI`)

### Verified Candidate Facts
- **SAS Requirement:** Holds the **SAS Self-Paced badge**. **Action:** Locate and include SAS Graduate Work as an official `SwA` artifact and confirm its date is inside the 2-year window.
- **2-Year Recency Window (KB p.3 Mandatory):** Self-Presentation (`<10m`) and submitted SA artifacts MUST come **exclusively from the past 2 years**.
  - **Inside 2-Year Window:** **Cox Automotive (current engagement)** + **SAS Self-Paced Graduate Work** + **1–2 Extra-Mile Slides** (mentoring, interviewing, internal tech sharing, SAS).
  - **Outside 2-Year Window (Do NOT put in B1 Self-Presentation slides):** Niyo, ICICI, Arrakis. Keep only as verbal background if asked about prior career.
- **Open Eligibility Checks (`UNVERIFIED` — Resolve in Step 0):**
  1. `"Tech Lead on 2+ projects in past 3 years"` gate (confirm with Line Manager whether distinct Cox workstreams qualify).
  2. Prior career gap (`Nov 2022 – Jul 2023`) factual narrative.
  3. EPAM Profile Score (`≥80`) and 6-month productive utilization (`≥70%`).

### Cox Automotive Architecture Section — **`REBUILD FROM WIKI`**
> **STRICT ANTI-HALLUCINATION LOCK:** Zero numbers or AWS services from the AI-generated Spec PDF may appear in any artifact, deck, or mock answer.

- **Verified Real Stack:** **AWS + Node.js / TypeScript + Amazon DynamoDB ONLY** (NO Aurora/SQL, NO ECS Fargate, NO EventBridge, NO OpenSearch, NO ElastiCache).
- **Verified Real Code Patterns:** Real synchronous/asynchronous integration patterns and **DynamoDB `ConditionExpression`** optimistic locking exist in production code.
- **Metrics & Diagrams Status:** **`UNVERIFIED` — REBUILD FROM WIKI.** Consolidate scattered Cox wiki pages/diagrams and pull verified metrics strictly from real **CloudWatch / Grafana** dashboards using [COX_REALITY_CAPTURE_TEMPLATE.md](COX_REALITY_CAPTURE_TEMPLATE.md).
- **Mandatory Submission Artifacts (Lean, Tight, 100% Defensible):**
  1. `<10m` Self-Presentation Deck (`1–2` intro + extra-mile slides + `2–3` slides on real Cox architectural activities from last 2 years).
  2. `Artifact description (Template).docx` (clear attribution of what YOU personally authored).
  3. Clean SA Artifacts (SAS Graduate Work + consolidated real Cox wiki/architecture docs/diagrams — **pre-validated via EPAM Technology Copilot** if still active).
  4. `Confirmation.docx` (rules acceptance + primary technical domain & practice).

---

## 4. Weighted B1 Core Syllabus (100% Effort Allocation + All 38 EPAM Skills + Pass Tests)

> **Effort Weights:** Every study hour follows this exact weighting (separate from artifact consolidation time). Every block requires passing its objective **Pass Test** before moving to `SUBMITTED`.

| Block | Weight | Mapped EPAM Skills (All 38/38 Covered) | Core Decision-Level Topics | Objective Pass Test |
|---|---:|---|---|---|
| **B1. Workshop Mechanics, Live Design & Mocks** | **30%** | `Solution Architecture (Core)`, `Client Relations`, `Communication (NAT B2)`, `Adaptability`, `Ownership`, `Consultancy`, Real Authorship Defense | 40-min time-boxed run sheet; Assumption Log; Decision/Action-Item capture; KB-Compliant Lean Visible Set + **Announced View Menu**; 12+ curveballs (`CEO/CSO/CTO/CFO/PO/SA`); non-technical stakeholder translation; 5 non-compound pre-session questions; 1 alternate path per ADR; **45-min real-Cox + SAS authorship defense**. | Pass **2 consecutive timed 100-min mock panels** before clicking `SUBMITTED` (*Going Green* + *KB Online Training SaaS* or unseen case) + **1–2 recorded HUMAN-evaluated mocks** during the 7–10 day scheduling window + **1 recorded 45-min real-Cox authorship cross-exam** with zero P0 auto-fails. |
| **B2. Data, AWS Deployment, Security & Production Engineering** | **20%** | `Databases (3/5)`, `Cloud Platforms (3/5)`, `Cloud Design Patterns (2/5)`, `Software Development (4/5)` | **Data:** DynamoDB PK/SK/GSI/hot-partition & `ConditionExpression` design; RDBMS indexing (B-Tree, composite, covering) & **5 transaction isolation anomalies** (`Dirty Read`, `Non-Repeatable Read`, `Phantom Read`, `Lost Update`, **`Write Skew`**); CAP/PACELC; Sharding (`Lookup/Range/Hash`); CQRS & Event Sourcing; Expand-and-Contract zero-downtime migrations.<br>**AWS & Security:** VPC, public/private subnets, NAT Gateway vs VPC Endpoints (Gateway/Interface), Security Groups vs NACLs, IAM least-privilege roles, KMS envelope encryption; **STRIDE-lite** threat modeling; **OAuth2/OIDC flows** (`Auth Code + PKCE` for Web/Ops; **Kiosk Anonymous Quote + Device Authorization Grant or BFF Confidential Client** — never Client Credentials secret in browser JS!; `Client Credentials` strictly server-to-server); Federated Identity, Gatekeeper, Valet Key; OWASP API Top 10; PII/residency (`GDPR/PIPEDA`).<br>**Sizing, Node & Ops:** Back-of-envelope TPS/storage/bandwidth/AWS monthly cost; **Node.js concurrency** (event loop, async I/O, worker threads, optimistic vs distributed locking); **distributed failure tracing** (correlation IDs, OpenTelemetry logs/metrics/traces, runbooks); **testing strategy** (test pyramid, sync/async contract tests, load tests). | **(1)** Design a DynamoDB PK/SK/GSI schema avoiding hot partitions for a 10x burst case. **(2)** Diagnose all **5 SQL isolation anomalies** (including Write Skew) & pick exact isolation/lock fix. **(3)** Sketch a private-subnet AWS VPC + VPC Endpoint + IAM + KMS path in 5 mins. **(4)** Run a 5-min STRIDE-lite + pick exact OAuth2 flow for Web vs Kiosk (Anonymous + Device Grant / BFF) vs Server Worker. **(5)** Compute storage/TPS/AWS monthly cost within 2x order of magnitude (verified in AWS Pricing Calculator). **(6)** Trace a broken async order across API → SQS → Worker → DB with correlation IDs & explain Node event-loop blocking fix. |
| **B3. Architecture Documentation, Views, Governance & Estimation** | **15%** | `Documenting Architecture [Gold]`, `Solution Arch Best Practices [Gold]` (`ADD`, `ATAM`, `ADRs`), `UML (3/5)`, `Reference Architectures (1/5)`, `Estimation & Work Planning` | EPAM **SAD** & **SARR** document structures; Viewpoint/View modeling (**C4 L1–L3**, **4+1**, **SEI Views & Beyond**); **6 Mandatory Views** (`Context`, `Container`, `Deployment`, `Security`, `Data`, `Cost` — combining annotated L2 + visible NFR table + **Announced View Menu**); **ADD** (Attribute-Driven Design); **ATAM-lite** (sensitivity points, tradeoff points, risks, non-risks); ADRs with explicit alternatives; **WBS**, **coarse-grained estimation**, **POC planning** (hypothesis, exit criteria, timebox); **EA-lite** (baseline vs target, business capability map, evolution roadmap); tailoring AWS/EPAM reference architectures. | Produce from scratch for *Going Green* (under 60 mins): **(1)** Upfront visible set (C4 L1, Deployment/Security-annotated C4 L2, NFR/QA table, 1 Mini-LLD, 3 ADRs w/ alternates), **(2)** Announced-Menu drill views (Deployment, Security, Data, Cost), **(3)** 1-page WBS + coarse estimate + 2-week POC plan + ATAM-lite risk table + EA-lite 3-year roadmap. **(4)** Pass EPAM Tech Copilot check on consolidated Cox + SAS docs. |
| **B4. Architectural Styles, Patterns, LLD & NFR Tactics (SAS Mod 4)** | **15%** | `Software Architectural Styles [Gold 4/5]`, `Design Patterns [SE Gold 4/5]`, `Application Architecture (4/5)`, `Software Architecture (3/5)`, `Design & Develop for FR/NFR (2/5)` | **SAS Mod 4 Complete:** Style vs Pattern vs Tactic (SEI); SoC, Coupling & Cohesion; Monolith (Module/Allocation/Runtime, Monolith-First), Layered (Closed/Open/Sinkhole), Microservices (Y-Axis Scale Cube, internal anatomy), EDA (**Mediator vs Broker**), Big Data (Batch + Stream), REST (6 Constraints + **Richardson L0–L3 / HATEOAS**), Microkernel/Plug-in, Space-Based, SOA, MACH, Headless, Data Mesh, Nanoservices anti-pattern.<br>**Patterns:** GoF (Factory, Builder, Adapter, Facade, Proxy, Decorator, Strategy, Observer, State, Chain of Responsibility, Command) + **Hohpe & Woolf EIPs** (4 styles, Gateway, Request-Reply, Guaranteed Delivery, Aggregator, Enricher, **DLQ [broker-side]** vs **Invalid Message Channel [receiver-side]**); **Hanmer Fault Tolerance** (Error Life Cycle, Bulkheads/Units of Mitigation, Spatial/Temporal/Informational Redundancy, Voting/TMR, Heartbeat, Leaky Bucket, Circuit Breaker); **Zero-Downtime Releases** (Blue-Green, Canary, Feature Flags [6 uses]).<br>**LLD, API & NFR Math:** **Composite SLA math** (series `SLA_1 × SLA_2` vs parallel `1 - (1-A)^n`); **LLD for a Rule Engine** (UML Class + State diagrams); API versioning, pagination, idempotency keys, webhook HMAC/replay protection, rate limiting. | **(1)** Calculate composite SLA for a 3-hop serial + redundant path in 2 mins (labeling assumed SLAs `UNVERIFIED`). **(2)** Draw UML Class + State LLD for the *Going Green* versioned rule engine + re-quote lifecycle in 10 mins. **(3)** Deliver 90-second `C-I-S-T` answers (with 1 rejected alternate) for 8 random SAS Mod 4 styles/patterns/EIPs/fault-tolerance drills without notes. |
| **B5. GenAI & AI Architecture (B1 Level 2/5 Bar — ZERO Pre-B1 Coding PoC Required)** | **8%** | `AI Architecture (2/5 — explicit portal gap)`, `Applied GenAI for SDLC Efficiency (2/5)` | **Scope Clarification (Do NOT Delay B1):** **NO new coding PoC is required BEFORE B1 submission.** Hands-on Evident GenAI PoCs live strictly post-B1 in Stage 2 ([STAGE2_STAGE3_SCALING.md](STAGE2_STAGE3_SCALING.md)).<br>**SDLC GenAI Governance:** Requirements/C4/ADR/test acceleration with zero client-data leakage, IP compliance, human verification.<br>**B1 Level 2/5 AI Decisions:** Managed API (`AWS Bedrock`/Claude/GPT) vs Open-Source vs Self-Hosted; **Prompting vs RAG vs Fine-Tuning** decision tree; basic RAG pipeline (ingestion, chunking, hybrid BM25 + vector search, pre-retrieval metadata/RBAC filtering); PII redaction; OWASP LLM Top 10 basics (prompt injection, data leakage, excessive agency); latency/cost budgeting & provider outage fallback; build vs buy vs deterministic rule. | Pass **2 timed 5-min whiteboard decision drills**: **(1)** Governed Enterprise RAG (defend when NOT to fine-tune, design pre-retrieval RBAC + PII guardrails); **(2)** *Going Green* AI photo-grading curveball (accuracy, human-in-the-loop override, cost per inspection, privacy, deterministic fallback) + recite all 6 **Awareness Shield** answers cold. |
| **B6. Leadership, Business, SDLC & People-Dev Evidence** | **7%** | `Business` (4 skills), `SDLC` (4 skills: Scrum, Methodologies, Estimation, Delivery), `Leadership`, `Business Acumen`, `Team Player`, `Managing Teamwork`, `DEI`, `Developing Others`, `Self-Development` | **Business:** Needs identification, KPI/TCO/ROI alignment, SMART goals, Stakeholder mapping (`CFO` = ROI/TCO, `CISO` = risk/compliance, `Legal` = privacy/regulatory, `Product` = time-to-market).<br>**SDLC & Delivery:** Scrum/XP/Kanban vs Waterfall/RUP awareness, BA collaboration, coarse estimation, delivery risk tracking, leading a squad of up to 6 engineers.<br>**Consultancy & People Dev:** Offering constructive alternatives when Proposal A is declined; guiding meetings to written decisions/action items; documenting People-Dev proof (`1+` mentored L3/L4, project interviews, assessment committees, internal knowledge sharing). | **(1)** Complete People-Development & SDLC Evidence Log (real names/dates/outcomes). **(2)** Pass 4 stakeholder-pushback drills (rejected proposal, impossible deadline, CISO security veto, CFO cloud-cost cut) in `<90s` each using `C-I-S-T` / `STAR-T`. |
| **B7. DDD, Microservices & Cloud Migration (`6 Rs`)** | **5%** | `Domain-Driven Design (2/5)`, `Microservice Architecture Style (2/5)`, `Cloud Migration (1/5)` | Strategic DDD (Core/Supporting/Generic Subdomains, Bounded Contexts, Context Maps: **ACL, Shared Kernel, Open Host Service**); Tactical DDD (Aggregates, Entities, Value Objects, Domain Events); Monolith-First vs Microservices extraction triggers; DB-per-service & Saga (Choreography vs Orchestration); **Cloud `6 Rs`** (`Rehost`, `Replatform`, `Refactor`, `Repurchase`, `Retire`, `Retain`), Strangler Fig + CDC (`Debezium`), cutover & rollback risk. | Decompose KB Page 8's 10-year legacy monolith (*US Tax App*) in 10 mins: define 3 Bounded Contexts, draw an ACL boundary, choose `6 Rs` mix, and outline a Strangler Fig + CDC phased cutover with rollback criteria. |

---

## 5. Random Curveball "Awareness Shield" (60-Second Defensive Definitions)

> **Purpose:** Prevents sitting blank if a B1 panelist tosses an external-market or senior-architect curveball. **Time Cap:** Review as concise 60-second conceptual flashcards ONLY. Full hands-on implementation & PoCs live strictly post-B1 in [STAGE2_STAGE3_SCALING.md](STAGE2_STAGE3_SCALING.md).

| Random Curveball Topic | 60-Second Architect-Grade Answer (Enough to Never Sit Blank) |
|---|---|
| **IaC & Drift (`Terraform` vs `AWS CDK`)** | *"We manage all cloud infra declaratively in Git—AWS CDK if the team is already strong in TypeScript and AWS-only, Terraform if multi-cloud or enterprise standardization is needed. Use remote state with locking (S3 + DynamoDB) and CI drift detection so nobody clicks changes in prod."* |
| **SLI / SLO / Error Budgets** | *"SLI is the measured metric (e.g., 99.92% successful quote API calls `<500ms`), SLO is our internal reliability target (`99.9%`), SLA is the external legal contract (`99.5%`, always looser than SLO). The remaining `0.1%` is our error budget—if we burn it fast, we freeze feature releases and fix reliability."* |
| **Live Production RCA (Node / DB / Queue)** | *"Isolate by layer using correlation IDs: (1) Node event-loop lag → check synchronous CPU/JSON/regex work or memory leak (unbounded cache/listeners via heap snapshot); (2) DB latency → check missing index/full scan or DynamoDB hot partition key; (3) Queue backlog → check downstream timeout or poison message looping into DLQ."* |
| **Modern GenAI Curveballs (Above 2/5)** | **ACL-Aware RAG:** *"Enforce user/tenant permissions as a pre-retrieval metadata filter in the vector/search query—never retrieve unauthorized chunks and ask the LLM to hide them."* **Indirect Prompt Injection:** *"Treat retrieved documents/web text as untrusted data; separate system instructions, validate tool schemas strictly, and require human approval for destructive actions."* **CI Evals:** *"Run automated golden-dataset checks (retrieval hit-rate, faithfulness/groundedness) in CI before changing prompts or models."* **Agent Failure Modes:** *"Guard against infinite tool loops (max-step/token budget), hallucinated tool args (strict JSON schema validation), silent partial success (explicit state machine), and non-idempotent retries (idempotency keys on every write tool)."* **Cost & Data Residency:** *"Track token cost per tenant/feature in a cost ledger, route simple tasks to cheaper/faster models with provider fallback, and use regional endpoints (e.g., Bedrock in-region with zero data retention) for compliance."* |
| **Kubernetes (`EKS`) vs `ECS` / `App Runner` / `Lambda`** | *"Default to managed serverless (`Lambda`) or managed containers (`ECS`/`App Runner`) for a 6-month MVP or small team to avoid K8s control-plane and ops tax. Choose `EKS` only when multi-cloud portability, complex custom networking/sidecars, or an existing platform-engineering team justifies the overhead."* |
| **AWS FinOps & Multi-Region Traps** | *"Always measure unit cost (cost per device/1K quotes). Watch hidden AWS bill drivers: NAT Gateway data-processing charges (replace with S3/DynamoDB Gateway VPC Endpoints!), cross-AZ data transfer, and oversized log retention. Don't jump to Multi-Region Active-Active for low-availability MVPs—Active-Active doubles cost and introduces cross-region write-conflict complexity."* |

---

## 6. Complete `UNVERIFIED` Register (Zero Guessing)

| # | Item Marked `UNVERIFIED` | Why Unverified | Verification Owner & Action |
|---:|---|---|---|
| 1 | **Current Live EPAM KB Assessment Policy & 7–10 Day Scheduling Window** | Attached KB PDF is a legacy export; queue length (`7–10` days vs `~3` months), SAS rule, Tech Copilot, and draft rules may have changed. | Candidate: check live `kb.epam.com` SA Assessment space & confirm with Manager in Step 0. |
| 2 | **24h Pre-Session Draft Submission Rule** | KB p.7 says share draft 24h before; Going Green email L30 says do not send draft. | Candidate: confirm directly via email with Committee Head when scenario arrives. |
| 3 | **Real Cox Automotive Metrics, Topology & Authored Share %** | Scattered across internal wiki & CloudWatch/Grafana; Spec PDF numbers were AI-hallucinated and purged. | Candidate: populate [COX_REALITY_CAPTURE_TEMPLATE.md](COX_REALITY_CAPTURE_TEMPLATE.md) from real wiki + dashboards. |
| 4 | **`Tech Lead on 2+ Projects in Past 3 Years` Gate** | Only Cox Automotive falls in last 2+ yrs. | Candidate: verify with Line Manager whether distinct Cox initiatives/streams count as `2+` projects. |
| 5 | **Prior Career Gap (`Nov 2022 – Jul 2023`) Evidence** | Unexplained gap between Niyo and EPAM in `RESUME_MASTER.md`. | Candidate: prepare factual, consistent explanation before Stage 2 external interviews. |
| 6 | **EPAM Profile Score (`≥80`) & Billability (`≥70%`)** | Administrative gates from Spec p.1 not yet verified on portal. | Candidate: check EPAM Telescope / portal in Step 0. |
| 7 | **SAS Self-Paced Graduate Work File Location & Date** | Badge confirmed held; file not yet located and 2-year recency date not verified. | Candidate: locate and verify completion date in Step 0. |
| 8 | **People-Development Evidence Log** | Proof of mentored L3/L4s, interviews conducted, committees, internal talks not yet documented. | Candidate: compile factual dates/names/outcomes in Step 0–1. |
| 9 | **`Claude Certified Architect` as EPAM Vendor Cert Nice-to-Have** | Handoff p.4 says cert *"in their primary technology stack"* (AWS/Node/TS). | Candidate: treat as bonus, do NOT rely on it as primary-stack cert; verify with Manager. |
| 10 | **Going Green Payout Rails (`Stripe Connect`), Tax Reporting (`1099-K`), State Secondhand-Dealer Rules, AWS/Keycloak SLAs & Monthly Cost** | Payout provider fit, direct-purchase tax reporting applicability, state dealer rules, exact SLAs, and cost estimate are assumptions. | Flag as verification questions/assumptions in workshop; recompute cost once in AWS Pricing Calculator. |
| 11 | **Internal B1 Hike (`~15–20%`), Stage 2 (`₹75–80L` Fixed Stretch) & Stage 3 (`₹90L–1.1 Cr+` Fixed) Comp Bands & Employer Loops** | All compensation projections, AWS cert codes, and company interview loops are unverified until checked live. | Confirm EPAM promo %/effective date with Manager/HR; validate Stage 2 bands & loops via 5 live JDs + recruiter calls post-B1. |

---

## 7. Related Active Files (Clean Control Architecture)
- **Top 25 Daily-Use Architect Jargons (Plain-English Cheat Sheet — Start Here):** [B1_TOP25_JARGON_CHEATSHEET.md](B1_TOP25_JARGON_CHEATSHEET.md)
- **Self-Paced Readiness-Gated B1 Roadmap:** [PLAN_4_MONTH.md](PLAN_4_MONTH.md)
- **Step-by-Step HLD Roadmap, Topic Syllabus (`U1–U10`) & Post-B1 Video Map (`V0–V10`):** [B1_HLD_ROADMAP_AND_TOPICS.md](B1_HLD_ROADMAP_AND_TOPICS.md)
- **Live Workshop Run Sheet, Curveballs & 45m Cox Cross-Exam Playbook:** [B1_CASE_STUDY_PLAYBOOK.md](B1_CASE_STUDY_PLAYBOOK.md)
- **Fully Resolved *"Going Green"* Reference Solution & 4-Level Complexity Ladder:** [GOING_GREEN_RESOLVED_REFERENCE.md](GOING_GREEN_RESOLVED_REFERENCE.md)
- **Cox Real Data Capture Worksheet:** [COX_REALITY_CAPTURE_TEMPLATE.md](COX_REALITY_CAPTURE_TEMPLATE.md)
- **Post-B1 Stage 2 (Hop 1 + 2 Evident GenAI PoCs) & Stage 3 (Hop 2) Scaling Plan:** [STAGE2_STAGE3_SCALING.md](STAGE2_STAGE3_SCALING.md)
