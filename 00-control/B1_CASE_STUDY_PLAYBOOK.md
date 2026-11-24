# EPAM B1 CASE-BASED ASSESSMENT — LIVE WORKSHOP, GOING GREEN & AUTHORSHIP PLAYBOOK
> **Location:** `engineering-foundations/00-control/B1_CASE_STUDY_PLAYBOOK.md`  
> **Status:** Active Self-Paced Baseline | **Strictly Private B1 Prep — NEVER Publish EPAM KB Cases, Going Green, or Cox Internals**  
> **Sole Source of Truth:** [MASTER_ARCHITECT_SYLLABUS.md](MASTER_ARCHITECT_SYLLABUS.md)

---

## 1. Standardized Session Format (Trained to the KB Superset)

> **Source Reconciliation:** KB p.6–7 lists `1.5h` (`40m` workshop + `20m` Q&A) and `24h` draft submission; the real *"Going Green"* email lists `~100m` (`40m` workshop + `30m` Design Q&A) and *"don't need to send draft solution."* **Train to the harder superset below and explicitly confirm the 24h draft rule with your Committee Head.**

| Block | Duration | Driver | Exact Objective |
|---|---:|---|---|
| **1. Intro** | `2–3 min` | Committee Head | Introduces `3–5` experts from `3+` countries (role-playing customer stakeholders: `PO / CTO / SA / CEO / CSO / CFO`). |
| **2. Self-Presentation** | **`<10 min`** | **Candidate** | **`1–2` slides:** intro + extra-mile contributions (SAS, mentoring, interviews, internal talks). **`2–3` slides:** real architectural activities from **last 2 years ONLY (Cox Automotive + SAS)** — problem statement + proposed architecture with diagrams. *(Zero Niyo/ICICI/Arrakis slides.)* |
| **3. Experience & Docs Q&A** | `10 min` | Committee | Forensic cross-exam of your submitted artifacts (verifying what YOU personally authored, why choices were made, and real metrics). |
| **4. Workshop Rules** | `2 min` | Committee Head | Transitions committee into customer stakeholder personas. |
| **5. Candidate-Driven Workshop** | **`<40 min`** | **CANDIDATE DRIVES** | Present minimal pre-drafted solution, actively interrogate stakeholders, maintain Assumption & Decision Logs, and **update diagrams LIVE** as constraints shift. |
| **6. Deep Design Q&A** | **`20–30 min`** | Committee | Committee drops customer personas and grills NFRs, HLD/LLD, security, data, costs, failures, and ADRs as Senior/Chief Architects. |
| **7. Wrap-Up / Feedback** | `5 min` | Committee | Closing remarks *(official result delivered via Manager within 7 business days)*. |

### Mandatory Pre-Session `72h → 0h` Checklist
- **`T-72h` to `T-48h` (Scenario Arrives):** Read every sentence twice for hidden contradictions (like *check vs wire* in Going Green). **Email Committee Head immediately to confirm:** *"Would you like my draft diagram shared 24h before the session, or presented live during the workshop?"*
- **`T-48h` to `T-24h` (5 Questions):** Send **max 5 single, non-compound questions** tagged by stakeholder (`PO / CTO / SA`). Continue drafting while awaiting answers.
- **`T-24h`:** Lock your **KB-Compliant Lean Visible Set + Announced View Menu** on an editable canvas (**Excalidraw / Miro**):
  - **Upfront Visible Set (Lean, Complete, Zero Silent Omissions — KB p.7 Compliant):**
    1. **C4 Level 1 (System Context)**
    2. **Lean C4 Level 2 (Container Diagram)** — *proactively annotated with compact **Deployment** (AWS Region / VPC / Private Subnets) & **Security** (Keycloak OIDC / TLS / KMS / Valet Key) boundaries*
    3. **Compact NFR / Quality Attribute Table with Metrics** *(explicitly visible upfront!)*
    4. **1 Targeted Mini-LLD Diagram** — *ONLY the hardest mechanism (e.g., Order/Re-Quote State Machine)*
    5. **1-Page ADR & Assumption Table** — *max 3 ADRs, 1 alternate held ready per ADR*
  - **Announced View Menu (Speak Aloud at Minute 14 — Never Hide Silently):** State explicitly: *"I also have detailed **Deployment, Security/STRIDE, Data Schema/Rule-Engine LLD, Cost Estimate, and 6-Month WBS** views ready—which one would you like to drill into first?"*

---

## 2. 40-Minute Time-Boxed Workshop Run Sheet

| Window | Duration | Candidate Action | Anti-Fail Check |
|---|---:|---|---|
| **`00–05m`** | `5m` | **Frame & Align:** State business goal, hard constraints (timeline, scale, budget, compliance), recap answers to the 5 pre-session emails, and read out **3–4 explicit Assumptions** asking PO/CTO/SA to confirm/correct. | Don't jump straight to AWS boxes before confirming scope & MVP vs Phase 2. |
| **`05–14m`** | `9m` | **C4 L1 + Lean C4 L2 Walkthrough:** Walk through actors, external integrations, and the minimal container topology. Explain *why* each box exists (and explicitly what you deliberately left OUT for MVP). | Every box on screen must earn its place from an FR/NFR. Zero premature Kafka/K8s/Redis. |
| **`14–27m`** | `13m` | **Active Stakeholder Discovery & Live Edits:** Ask targeted questions to PO (edge cases/business rules), CTO (team/cloud/compliance/cost), SA (existing landscape/Keycloak/ERP). **Edit your diagram & Assumption/Decision Log LIVE** when they inject curveballs! | **Talk `<60%`, listen `>40%`.** Summarize every stakeholder answer into a concrete architecture decision. |
| **`27–35m`** | `8m` | **Hardest-Flow LLD + 3 Core ADRs (With Alternates):** Walk through the 1 targeted LLD (e.g., Rule Engine + Re-Quote State Machine) and 3 ADRs (`C-I-S-T`), stating the alternate option ready if constraints change. | If they reject Proposal A, pivot calmly to Alternate B without defending ego. |
| **`35–40m`** | `5m` | **Risks, Next Steps & Decision/Action-Item Recap:** Surface top 3 risks + mitigations, confirm MVP milestones/POC need, and read back the **Decision & Action-Item Log** to close the workshop cleanly. | Proves EPAM mandatory criterion: *"Can guide discussions towards specific decisions and action items."* |

### Live Workshop Capture Templates (Keep Side-by-Side on Canvas)
**A. Assumption Log**
| ID | Assumption Stated | Owner (`PO/CTO/SA`) | Status (`Confirmed / Revised`) | Impact on Architecture |
|---|---|---|---|---|
| `A1` | `[e.g., Kiosks quote & print labels only; no physical drop-box]` | `PO` | `[Update live]` | `[Removes hardware lockbox IoT integration]` |

**B. Decision & Action-Item Log**
| ID | Decision / Action Item | Decided By | Rationale / Trade-Off | Open Follow-Up / POC |
|---|---|---|---|---|
| `D1` | `[e.g., Single US AWS region for MVP, ISO currency/locale schema for Yr-3 Canada]` | `CTO + Arch` | `[Hits 6-mo MVP & low cost; clean PIPEDA migration path]` | `[Validate carrier API for Canada in Phase 2]` |

---

## 3. Stakeholder Curveball Bank (12 Scenarios Across All 6 Personas)

> Practice responding in **60–90 seconds (`C-I-S-T`)** + making 1 concrete live edit on your diagram.

| # | Persona | Live Curveball Injected Mid-Workshop | Winning Architect Response + Live Diagram Action |
|---:|---|---|---|
| **1** | **CEO** | *"Our competitor just launched—cut the 6-month MVP to 3 months. What do you drop?"* | Protect core revenue loop (Web quote → mail-in → manual/basic inspection → payout). Defer mall kiosks, automated eBay API (use CSV), and admin rule UI (seed versioned JSON configs via GitOps). Update MVP boundary box live. |
| **2** | **CFO** | *"Your AWS estimate is 40% over our startup budget. Cut monthly infra cost now."* | Switch always-on compute (`ECS`/`App Runner`) to scale-to-zero serverless (`Lambda` + `API Gateway`) or right-sized single-AZ dev/staging; replace NAT Gateway with S3/DynamoDB Gateway VPC Endpoints; tighten log retention. Annotate cost delta live. |
| **3** | **CSO / CISO** | *"We got hit with a ransomware/PII audit last quarter. Prove customer bank details & phone data can't leak."* | Never store raw bank credentials (delegate to regulated payout provider via tokenized recipient ID); enforce factory-reset data-sanitization attestation + chain-of-custody log; private subnets + KMS encryption + Keycloak RBAC + Valet Key pre-signed S3 URLs with short TTL. |
| **4** | **CTO** | *"Our engineering team only knows .NET/Azure (or Python/GCP)—reject your AWS/Node stack."* | Pivot immediately without friction: the architecture is style/pattern-driven, not cloud-locked. Swap cleanly: `App Service/Container Apps` + `Azure SQL/Cosmos` + `Service Bus` + `Blob SAS (Valet Key)` + existing `Keycloak OIDC`. Update cloud icons live. |
| **5** | **CTO** | *"Why didn't you use Microservices and Kafka? The prompt says 'hopefully millions of users'!"* | Cite the math: Year 1 = `500 → 4K/mo` (`<1 RPS`). Microservices + Kafka burn 3 of 6 months on distributed ops, schema governance, and debugging. Modular Monolith + SQS gives clear bounded modules to extract *when* scale or team count (`>2` squads) actually justifies it. |
| **6** | **PO** | *"Actually, mall kiosks MUST accept physical phones in a robotic drop-box and issue instant payouts!"* | Flag fraud/inspection risk immediately: without physical inspection, instant payout invites bricked/stolen devices. Propose two options: (A) Kiosk holds device in locked bin + triggers provisional hold, payout ONLY after warehouse/automated diagnostic scan; or (B) integrate third-party kiosk hardware SDK (adds 2–3 months + hardware SLA). Log decision & update L1/L2. |
| **7** | **PO** | *"Business ops wants to change pricing rules 5 times a day—won't that corrupt in-flight customer quotes?"* | Pin `rule_version_id` + immutable rule snapshot onto the `Quote` entity at creation time (`valid_until = +14 days`). Rule edits create `vN+1` cleanly; historical quotes & inspections always evaluate against the exact pinned snapshot. |
| **8** | **SA** | *"Our legacy corporate ERP handles all vendor/customer payouts via nightly SFTP batch files—no modern REST payout API allowed."* | Apply Hohpe & Woolf **File Transfer + Adapter/ACL** behind the `Payout` module boundary: write idempotent payout ledger records in DB, generate signed nightly batch file to S3/SFTP, reconcile ERP settlement return file next morning. Core state machine stays unchanged! |
| **9** | **SA** | *"Keycloak goes down for 2 hours during a corporate maintenance window—what breaks?"* | Short-lived JWT access tokens (`15m`) continue validating offline via cached JWKS public keys until expiry; new logins fail gracefully with clear maintenance banner; already-queued warehouse/webhook background jobs keep processing cleanly via internal service credentials/queues. |
| **10** | **CFO / PO** | *"Canada expansion just moved up from Year 3 to Month 9. Does our architecture collapse?"* | No—schema already carries `country_code`, `currency_code`, `locale`, and pluggable carrier/payout adapters. To meet Canadian **PIPEDA** / Quebec residency if required, deploy a second regional stack (`ca-central-1`) via IaC rather than complex Active-Active cross-border DB replication. |
| **11** | **CTO** | *"Marketing wants to add GenAI vision to auto-grade phone scratches from customer photos in MVP."* | Evaluate ROI & risk honestly: AI vision hallucinates/misses internal water/battery damage → financial loss if trusted blindly. Recommend **Phase 2 advisory assist** (AI pre-fills suggested grade for human inspector review, never auto-pays; track cost/image & accuracy evals; zero PII in prompts). |
| **12** | **CSO / Legal** | *"A stolen iPhone with Find-My-iPhone locked was mailed in and we wired money to a sanctioned individual. How do you prevent both?"* | Add mandatory gates before `Approved → Payout`: **(1) Intake Verification Gate** (IMEI/serial check against GSMA/stolen-device API + Activation Lock check); **(2) Compliance Gate** (AML/OFAC sanctions screening via payout provider + verify state secondhand-dealer rules [ID capture/holding periods — `UNVERIFIED`] and payout tax/reporting obligations with tax/legal [`UNVERIFIED`]). |

### "Explain to a Non-Technical Stakeholder" Drill (Mandatory Practice)
Practice explaining each concept in **30–45 seconds to a non-technical CEO/CFO/PO with ZERO jargon** (no "mutex", "ACID", "JWT", "partition key"):
1. **Why Modular Monolith over Microservices:** *"Building 10 separate kitchens for 500 meals a month doubles our build time and rent. We're building one clean kitchen with separate stations so we launch in 6 months—and if demand explodes, we can move the busiest station into its own building without rebuilding."*
2. **Idempotency on Wire Payouts:** *"If a network glitch makes our payment partner's system ask 'did this payout go through?' twice, we attach a unique receipt number to every payout so the bank refuses to pay the same customer twice."*
3. **Versioned Rule Engine + Pinned Snapshots:** *"Ops can add new phone models or tweak prices in a dashboard without waiting for engineers to deploy code—and every customer quote locks in a frozen copy of the rules from the day they got it, so yesterday's quote never surprises them after a price change."*
4. **Valet Key (Pre-Signed URLs) for Photos:** *"Instead of forcing heavy inspection photos through our main office reception desk, we hand the inspector a 5-minute pass to drop the photo straight into our secure storage vault—faster and much cheaper."*

---

## 4. Anchor Real Exam Case #1: *"Going Green"* (Electronics Recycling MVP)

### A. The 5 Single, Non-Compound Pre-Session Email Questions (Zero Compound Packing!)
> **Rule:** Maximum **5 questions total** (`SwA`). Each question asks **ONE clear decision**—never pack 2–3 sub-questions into one bullet.

1. **[PO — Payment Contradiction (Email L6 vs L13)]:** *Line 6 mentions customers receive a check, while Line 13 specifies wire transfer only (no cheque)—should we design strictly for wire/electronic bank transfer only?*
2. **[PO — Kiosk Scope]:** *Do mall kiosks only generate quotes and shipping labels, or must they physically accept and store devices on-site?*
3. **[PO — Re-Quote Rejection Handling]:** *When a customer rejects a revised post-inspection quote, must we ship the device back to them free of charge or offer free recycling?*
4. **[CTO — Team & Budget Constraint]:** *What engineering team size and approximate cloud/vendor budget do we have for the 6-month MVP?*
5. **[SA — Enterprise Integration Boundaries]:** *Beyond Keycloak IAM, are there mandatory existing enterprise systems (such as ERP/Finance or Warehouse Management) that the MVP must integrate with?*

### B. Complete Domain-Trap & Technical Matrix (All Audit Fixes Applied)
| Clue / Domain Risk | Trap (Fails Senior Devs) | Passing B1 Architect Decision (`C-I-S-T`) |
|---|---|---|
| **Check vs. Wire Contradiction (L6 vs L13)** | Blindly designing for checks OR ignoring the contradiction. | Flag in Pre-Session Q1. Assume **electronic bank wire / ACH only** unless PO overrides; isolate behind a `PayoutAdapter` interface so payment rail swaps don't touch core state. |
| **Payout Provider (`Stripe Connect` `UNVERIFIED`)** | Blindly naming `Stripe Connect` (built for merchant/marketplace onboarding, `UNVERIFIED` fit for one-off US B2C trade-in wires). | Buy vs Build: integrate a regulated US B2C **bank-wire/ACH payout provider** (e.g., bank wire API, Modern Treasury, Dwolla — evaluate fees/KYC in a 1-week POC) using **Idempotency Keys** (`payout_id`) and storing zero raw bank details locally. |
| **Scale Math (`500/mo` doubling/qtr) + `6-mo MVP`** | Drawing 12 microservices + Kafka + K8s for *"hopefully millions."* | Year 1 = `500 → 1K → 2K → 4K/mo` (`<1 RPS`); Year 2 = `8K → 16K → 32K → 64K/mo` (`<10 RPS` peak). **Modular Monolith** with 5 clean modules (`Catalog/Rules`, `Quote/Order`, `Logistics`, `Inspection`, `Payout`) hits 6 months cleanly with extraction seams. |
| **5–10 New Device Types/Mo + Custom Rules + 1-Yr Removal** | Hardcoding `if/else` per device OR hard-deleting inactive types (destroying audit trails!). | **Microkernel / Data-Driven Rule Engine:** Store device types, condition checklists, and pricing formulas as **versioned JSON rules** in DB managed by Ops Admin UI. **Quote Reproducibility:** Pin `rule_version_id` + immutable rule snapshot on every created `Quote`. **1-Year Removal:** Daily cron soft-archives (`status = RETIRED`) types with `last_received_at > 365 days` (hidden from new quotes, preserved for historical audits/in-flight orders). |
| **Data Sanitization & Chain of Custody** | Treating used phones like generic boxes (huge PII/legal liability!). | Mandatory **Inspection Gate** capturing inspector ID, timestamped condition photos (`Valet Key` S3), **factory-reset / certified data-wipe attestation** (NIST 800-88 / R2v3 concept), and immutable **Chain-of-Custody Audit Log** from receipt → wipe → resale or certified destruction certificate. |
| **Stolen / IMEI-Blacklisted / Activation-Locked Devices** | Paying out on stolen or iCloud/FRP-locked phones (unsellable + illegal!). | Integrate external **IMEI / Serial Blacklist check** (GSMA/carrier check) + mandatory Activation Lock (`Find My` / FRP) verification step during intake/inspection; route flagged units to quarantine/compliance workflow, blocking payout. |
| **Lithium-Ion Battery Hazmat Shipping** | Treating mail-in boxes as ordinary letters. | Shipping carrier adapter (`UPS/FedEx/USPS` aggregator) must generate **hazmat-compliant labels (`UN3481` lithium-ion battery rules)** and enforce damaged/swollen-battery rejection questions *before* mailing a box. |
| **AML / OFAC Sanctions, Tax Reporting & State Secondhand-Dealer Rules** | Wiring cash or reselling used electronics with zero financial/local legal checks. | Run recipient **OFAC/sanctions & basic KYC screening** via payout provider before wire; keep an append-only customer payout ledger and explicitly **verify payout tax/reporting obligations with tax/legal (`UNVERIFIED` — do not blindly assert `1099-K` applies to direct trade-in purchases!)**; ask PO/Legal about **state secondhand-dealer / pawn-law rules (`UNVERIFIED`: government ID capture, mandatory holding periods before resale, serial record keeping)**. |
| **Existing Keycloak IAM + Web & Mall Kiosks** | Rebuilding auth, forcing Cognito, OR putting an OAuth2 Client Credentials secret inside a browser-based kiosk app! | **Federated Identity:** Integrate Keycloak via **OIDC/OAuth2**: `Authorization Code + PKCE` for Web Customers & Warehouse RBAC; **Anonymous quote flow** for Mall Kiosks + device registration via **OAuth2 Device Authorization Grant (RFC 8628)** OR a **Backend-for-Frontend (BFF) confidential client** holding credentials server-side (never Client Credentials secret in tablet browser JS!). |
| **US Now → Canada in 3 Years + Low Availability** | Building expensive `99.999%` Multi-Region Active-Active today OR hardcoding USD/US. | Single US AWS region (`99.5%–99.9%` business-hours SLA — `ASSUMPTION — UNVERIFIED`, composite SLA ready in Announced View Menu). Design schema for evolution now (`country_code`, `currency_code`, `locale` for EN/FR-CA, pluggable carrier/tax/payout adapters) so Year-3 Canada (and PIPEDA residency if required) deploys cleanly via IaC. |

### C. KB-Compliant Upfront Visible Set (Zero Fluff, Zero Silent Omissions)
1. **C4 Level 1 (System Context):** Customers (Web & Mall Kiosk), Warehouse Inspectors, Ops Admin → **Going Green Platform** ↔ External Systems: `Keycloak IAM`, `Shipping Carrier API (hazmat labels + webhooks)`, `IMEI/Stolen-Device Check API`, `Wire/ACH Payout & Sanctions API`, `Resale Channel (eBay CSV in MVP / API Phase 2)`, `Certified E-Waste Recycler`, `Email/SMS Notifications`.
2. **Deployment/Security-Annotated Lean C4 Level 2 (Container Diagram) + Visible NFR Table:** Web SPA + Kiosk UI → `ALB / API Gateway` → **Modular Monolith (`Node.js/TS` on `App Runner` or `Lambda`)** (`Catalog & Rules`, `Quote & Order`, `Logistics`, `Inspection`, `Payout`) → **`PostgreSQL (RDS)`** *(relational state + ACID order/ledger + JSONB versioned rules)* + **`S3`** *(Valet Key inspection photos + destruction certificates)* + **`SQS (+ DLQ)`** *(carrier webhooks, notifications, payout dispatch/retries)* — annotated inline with US VPC/Private Subnets + Keycloak OIDC/TLS/KMS/Valet Key boundaries.
   - *Alternate Stack Ready (If CTO prefers Serverless/NoSQL or Azure):* `API Gateway + Lambda + DynamoDB (with ConditionExpression) + SQS + S3` OR `Azure Container Apps + Azure SQL + Service Bus + Blob SAS`.
3. **1 Targeted LLD Diagram (Order/Re-Quote State Machine + Rule Engine Class Sketch):**
   - **Order States:** `QUOTED (pinned rule_version_id, expires 14d)` → `BOX_SHIPPED` → `RECEIVED` → `INTAKE_SCREENING (IMEI/Lock)` → `[QUARANTINED]` OR `INSPECTING (Data Wipe + Checklist)` → `[MATCHED → APPROVED → PAYOUT_PENDING → PAID]` OR `[MISMATCHED → REQUOTED → CUSTOMER_ACCEPT (PAYOUT_PENDING) / CUSTOMER_REJECT (RETURN_SHIPPED or RECYCLE_APPROVED)]` → Terminal Disposition: `LISTED_FOR_RESALE` or `CERTIFIED_RECYCLED`.
   - **Rule Engine Classes (Strategy + Specification Pattern):** `DeviceType (id, status, lastReceivedAt)` `1—*` `RuleVersion (versionId, effectiveFrom, quoteRulesJson, inspectionChecklistJson)` ← `RuleEvaluator` (`PricingRuleStrategy`, `ConditionEvaluator`) → produces immutable `QuoteSnapshot (quoteId, ruleVersionId, inputs, computedPrice, expiresAt)`.
4. **3 Core ADRs (Each With 1 Mandatory Alternate Solution):**
   - **ADR-01: Modular Monolith vs. Microservices** (Driver: 6-mo MVP & `<1 RPS` Year 1) · *Alternate:* Serverless Lambda per domain module if CFO demands scale-to-zero cost.
   - **ADR-02: Versioned Data-Driven Rule Engine (JSONB + Strategy) vs. Hardcoded Device Logic** (Driver: 5–10 new device types/mo + quote reproducibility) · *Alternate:* Commercial Rules Engine (Drools/GoRules) if pricing math becomes complex multi-step decision tables in Year 2.
   - **ADR-03: Regulated 3rd-Party Wire/ACH Payout API vs. Custom Bank Integration** (Driver: 6-mo MVP, PCI/AML/OFAC compliance) · *Alternate:* Adapter to existing corporate ERP nightly SFTP batch payouts if SA mandates using corporate finance rails.

### D. Announced-Menu Drill Views (Offer Explicitly at Minute 14)
- **Composite SLA Math (`ASSUMPTION — UNVERIFIED`; verify current AWS SLA docs & internal Keycloak SLO):** `API/App (99.95% assumed) × RDS Single-AZ (99.5% assumed) × Keycloak (99.9% assumed) ≈ 99.35%` (or upgrade RDS to Multi-AZ `99.95%` assumed → `~99.8%` well above business-hours need; note external carrier/payout outages are buffered asynchronously via `SQS`, so they do NOT reduce quote/intake availability!).
- **Back-of-Envelope Sizing & Cost (Year 1 = `4K` devices/mo — `ASSUMPTION — UNVERIFIED`, recompute once in AWS Pricing Calculator before mock):** `<1 RPS` average; ~`5` photos/device × `3 MB` = `60 GB/mo` (`~720 GB/yr` S3 Standard → Intelligent-Tiering); Managed App Runner/Lambda + small RDS Postgres + SQS + CloudWatch ≈ **`$250–$500/mo` AWS infra** (excluding third-party shipping/payout transaction fees).
- **Coarse WBS & 6-Month MVP Milestones:** M1 Discovery/Keycloak/Payout POC (Weeks 1–3) → M2 Rule Engine + Web Quote + Carrier Labels (Weeks 4–10) → M3 Warehouse Intake/Inspection/Data-Wipe + Re-Quote State Machine (Weeks 11–17) → M4 Wire Payout + Sanctions/Tax-Compliance Ledger + Kiosk UI (Weeks 18–22) → M5 Load/Security/Pen-Test + Pilot Launch (Weeks 23–26).

---

## 5. Secondary Official KB Case #2: *"Online Training Center SaaS LMS"* (Mock #2)
- **Core Drivers (KB p.8):** US training center expanding to **B2C** (Social login: Google/Facebook) + **B2B multi-tenant employers** (Corporate SSO SAML/OIDC, custom programs, employee progress reporting). `500K` users, `5K` normal / **`25K` peak concurrent**, `5K` courses (`+20–30/mo`), `~10–15 TB` video, **`99.9%` SLA**, **`<2s` latency**.
- **Minimum Effective Architecture:** `CloudFront CDN` (HLS/DASH adaptive video + static assets) + `ALB/API` → Modular Monolith or 2–3 coarse services (`Catalog/Learning`, `Tenant/Auth`, `Video Pipeline`, `Reporting`) → `RDS PostgreSQL` (shared DB + `tenant_id` Row-Level Security for MVP; schema/pool option for enterprise tier) + `Redis` (read-heavy catalog/sessions) + `S3` (**Valet Key** pre-signed uploads) + `SQS` → `AWS MediaConvert` (async transcoding) + **CQRS Read Replica / Async Aggregation** so heavy B2B employer reports never degrade live student quizzes.
- **Alternate Paths Ready:** Dedicated DB-per-tenant for regulated B2B clients; third-party video host (`Mux`/`Vimeo Enterprise`) vs `S3 + MediaConvert + CloudFront` to cut time-to-market.

---

## 6. 45-Minute Recorded Real-Cox + SAS Artifact Authorship Cross-Exam Drill

> **KB p.2–3 Ground Truth:** *"Most questions will be based on artifacts and self-presentation... The Committee Head will review what part was created by the candidate."*  
> **Rule:** Record yourself audio-only for **45 minutes** answering these 12 forensic probes strictly from your verified [COX_REALITY_CAPTURE_TEMPLATE.md](COX_REALITY_CAPTURE_TEMPLATE.md) and SAS graduate work. **Zero invented metrics. If you don't know a number, stop and verify it in CloudWatch/Grafana before the real panel.**

1. **Authorship Split:** *"Point to your submitted Cox diagram—which exact boxes and decisions did YOU personally design vs. inherit from existing architects?"*
2. **DynamoDB Justification:** *"Why is Cox on DynamoDB only instead of a relational database? What exact access patterns made DynamoDB fit, and what query became harder because of it?"*
3. **Partition Keys & Hot Keys:** *"Walk me through your actual DynamoDB partition key, sort key, and GSI design. What happens if one dealership/vehicle gets 100x traffic?"*
4. **`ConditionExpression` Deep Dive:** *"Show me the exact race condition your DynamoDB `ConditionExpression` prevents. What happens in Node.js when `ConditionalCheckFailedException` fires—retry, fail fast, or compensating action?"*
5. **Sync vs. Async Boundary:** *"Why is [Flow X] asynchronous instead of synchronous REST? How do you guarantee at-least-once delivery doesn't cause duplicate state mutations?"*
6. **Poison Messages & DLQ:** *"Walk me through what happens when a malformed message lands in your queue at 3 AM. How is it detected, alerted, inspected, and replayed safely?"*
7. **Real Metrics Audit:** *"What is your actual peak RPS, P99 latency, and 5xx rate on CloudWatch/Grafana? Where is the first bottleneck if traffic triples tomorrow?"*
8. **Security & Secrets:** *"How are IAM roles, secrets, API authentication, and encryption handled across your Node/TS services?"*
9. **Failure & Rollback:** *"Describe a real production incident or risky deployment on Cox. How did you trace it across async boundaries, and how do you roll back a backward-incompatible change?"*
10. **Cost / FinOps:** *"What are the top 2 AWS cost drivers in your subsystem, and what architectural change would cut cost by 25%?"*
11. **SAS Graduate Work Defense:** *"In your SAS graduate work, why did you select that architectural style and those views? What single decision would you change today with hindsight?"*
12. **Team & Leadership Proof:** *"Give one concrete example from the last 2 years where a stakeholder or engineer disagreed with your design—how did you guide the room to a documented decision and action items?"*
