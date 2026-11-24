# COX AUTOMOTIVE — REALITY CAPTURE & AUTHORSHIP AUDIT TEMPLATE
> **Owner:** Sarwan Singh | **Created:** `2026-11-23`  
> **Purpose:** Consolidate scattered Cox Automotive wiki pages, diagrams, and real **CloudWatch / Grafana** dashboard metrics into a **100% authentic, defensible EPAM B1 artifact pack**—and track personal authored share (`%`) toward future **`SwA → SA I` Production-Based** (`≥75%` authored, `≤12` months old).  
> **NDA / Confidentiality Rule:** Keep real client data strictly internal to EPAM B1 submission & private prep. Never push client-identifiable numbers or diagrams to public GitHub, YouTube, or personal websites.

> **STRICT ANTI-HALLUCINATION RULE:**  
> Do **NOT** copy any number or service from the AI-generated Spec PDF (`2,500 RPS`, `99.95% SLA`, `P99 <150ms`, `RPO=0`, `RTO<15m`, `Aurora`, `ECS Fargate`, `EventBridge`, `OpenSearch`, `ADR-01 DynamoDB vs Aurora`). Every cell below MUST come from a verified Cox wiki, code repo, or live dashboard—or remain explicitly marked **`UNVERIFIED — CHECK SOURCE`**.

---

## 1. Engagement Scope & Eligibility Check (Last 2 Years)
- **Client & Program:** Cox Automotive (US) — Digital Retail Platform
- **Tenure:** `July 2023 – Present` *(ONLY engagement inside EPAM's 2-year self-presentation window)*
- **Role(s) Held:** Lead Software Engineer (`A4`) — *(list exact sub-projects / streams below to verify EPAM's `"Tech Lead on 2+ projects in past 3 years"` gate with Line Manager)*:
  - **Stream / Project 1:** `[Fill exact name, dates, team size led]`
  - **Stream / Project 2 (if distinct):** `[Fill exact name, dates, team size led]`
  - **Line Manager Confirmation on `2+ Projects in 3 Years` Gate:** `[UNVERIFIED — confirm date & outcome]`

---

## 2. Verified Real Component Inventory (Override All Old Files)

**Confirmed Baseline Constraints:**
- [x] Primary Cloud: **AWS**
- [x] Primary Runtime: **Node.js / TypeScript**
- [x] Primary Database: **Amazon DynamoDB ONLY** *(NO Aurora / MySQL)*
- [x] Confirmed NOT Present: **NO ECS Fargate · NO EventBridge · NO OpenSearch**
- [x] Confirmed Present in Real Code: **Sync/Async Integration Patterns · DynamoDB `ConditionExpression`**

| Layer / Component | Real AWS Service / Tech Used | Purpose in System | Personally Authored / Owned? (`%`) | Wiki / Repo Evidence Link |
|---|---|---|---|---|
| **Edge / API Layer** | `[e.g., API Gateway / ALB / CloudFront — FILL REAL]` | `[Fill real role]` | `[e.g., 80%]` | `[Confluence / Repo URL]` |
| **Compute / Services** | `[e.g., AWS Lambda / EC2 / EKS — FILL REAL]` | `[Fill real Node/TS services]` | `[%]` | `[URL]` |
| **Async Messaging / Streams** | `[e.g., SQS / SNS / DynamoDB Streams / Kafka — FILL REAL]` | `[Fill real sync/async flow]` | `[%]` | `[URL]` |
| **Primary Persistence** | **Amazon DynamoDB** *(exact table pattern: single-table or multi-table? GSIs?)* | `[Fill real entities & access patterns]` | `[%]` | `[URL]` |
| **Storage / Files** | `[e.g., S3 — FILL REAL or N/A]` | `[Fill]` | `[%]` | `[URL]` |
| **Auth / IAM / Security** | `[Fill real IdP / Cognito / Okta / IAM / KMS]` | `[Fill]` | `[%]` | `[URL]` |
| **Observability & CI/CD** | `[e.g., CloudWatch / Grafana / Bitbucket / GitHub Actions — FILL REAL]` | `[Fill]` | `[%]` | `[URL]` |
| **External Integrations** | `[List real upstream/downstream partner/internal APIs]` | `[Fill]` | `[%]` | `[URL]` |

---

## 3. Real Architectural Decisions Register (For ADRs & 45-Min Cross-Exam)

> *Pre-seeded with the 2 verified real code patterns. Replace placeholders with exact real context, constraints, and alternatives considered.*

| ADR ID | Real Decision Made | Real Business / NFR Driver | Real Alternative(s) Rejected & Why | Trade-Off Accepted & Mitigation | Candidate's Exact Role & Authored Share (`%`) | Evidence (Wiki / PR / RFC) |
|---|---|---|---|---|---|---|
| **REAL-ADR-01** | **Synchronous vs. Asynchronous Integration Pattern** *(fill exact flow)* | `[e.g., downstream latency / burst absorption / decoupling — FILL REAL]` | `[Fill real alternative]` | `[e.g., eventual consistency, DLQ/idempotency handling]` | `[e.g., Designed & authored 90%]` | `[URL]` |
| **REAL-ADR-02** | **Optimistic Concurrency via DynamoDB `ConditionExpression`** *(fill exact entity/race condition)* | `[e.g., preventing concurrent overwrite / double update — FILL REAL]` | `[e.g., pessimistic lock / transactional lock — FILL REAL]` | `[e.g., retry handling on ConditionalCheckFailedException]` | `[%]` | `[URL]` |
| **REAL-ADR-03** | `[Fill 3rd real decision — e.g., DynamoDB key/GSI design, retry/DLQ strategy, API contract, auth, etc.]` | `[Fill]` | `[Fill]` | `[Fill]` | `[%]` | `[URL]` |
| **REAL-ADR-04** | `[Optional 4th real decision]` | `[Fill]` | `[Fill]` | `[Fill]` | `[%]` | `[URL]` |

---

## 4. Real Production Metrics Capture (From CloudWatch / Grafana ONLY)

> *Leave `UNVERIFIED — CHECK DASHBOARD` until you personally read the metric off a live dashboard.*

| Metric | Verified Value | Time Window & Environment | Exact Source Dashboard / Tool | Date Verified |
|---|---|---|---|---|
| **Average & Peak Traffic (RPS / RPM / Daily Requests)** | `UNVERIFIED — CHECK DASHBOARD` | `[e.g., Prod, last 30 days]` | `[CloudWatch / Grafana name]` | `[YYYY-MM-DD]` |
| **API Latency (P50 / P95 / P99)** | `UNVERIFIED — CHECK DASHBOARD` | `[Prod, last 30 days]` | `[Dashboard name]` | `[YYYY-MM-DD]` |
| **Availability / Success Rate (5xx Error Rate)** | `UNVERIFIED — CHECK DASHBOARD` | `[Prod, last 90 days]` | `[Dashboard name]` | `[YYYY-MM-DD]` |
| **DynamoDB Scale (Item Count / Table Size / Peak RCU-WCU / Throttles)** | `UNVERIFIED — CHECK DASHBOARD` | `[Prod]` | `[AWS DynamoDB Console / CW]` | `[YYYY-MM-DD]` |
| **Async Queue Depth / DLQ Volume / Consumer Lag** | `UNVERIFIED — CHECK DASHBOARD` | `[Prod]` | `[CloudWatch / Grafana]` | `[YYYY-MM-DD]` |
| **Backup / DR Reality (PITR enabled? Actual RPO/RTO?)** | `UNVERIFIED — CHECK CONFIG` | `[Prod]` | `[AWS Console / Runbook]` | `[YYYY-MM-DD]` |
| **Approx. Monthly AWS Cost (if visible)** | `UNVERIFIED — CHECK COST EXPLORER / N/A` | `[Prod]` | `[Cost Explorer / Lead]` | `[YYYY-MM-DD]` |

---

## 5. Scattered Wiki & Artifact Consolidation Tracker (For B1 Submission Pack)

> *Committee Head checks: (1) What the artifact reveals about you, (2) **What part was created by you**, (3) Significance of achievements.*

| # | Existing Scattered Artifact (Wiki / Diagram / Tech Solution Note / Review) | Current Location / URL | What YOU Personally Created vs. Team | Authored Share (`%`) | Included in B1 Pack? (`Y/N`) | Tech Copilot Validated? (`Y/N`) |
|---:|---|---|---|---:|:---:|:---:|
| 1 | **SAS Self-Paced Graduate Work** *(Mandatory `SwA` anchor)* | `[Locate & paste local path]` | `100%` (candidate) | `100%` | `Y` | `[ ]` |
| 2 | `[Cox Consolidated Architecture Doc / SAD]` | `[Local / Confluence path]` | `[Specify exact sections]` | `[Target ≥75%]` | `Y` | `[ ]` |
| 3 | `[Cox Tech Solution Note / Integration Design / Review Doc]` | `[URL / path]` | `[Specify exact sections]` | `[%]` | `Y` | `[ ]` |
| 4 | `[Optional 4th Cox Wiki / Diagram / Runbook]` | `[URL / path]` | `[Specify]` | `[%]` | `[Y/N]` | `[ ]` |

---

## 6. People-Development & Extra-Mile Evidence Log (For `<10m` Self-Presentation Slides 1–2)

| EPAM Criterion (Handoff p.3 & KB p.3) | Concrete Verified Evidence (Names/Counts/Dates) | Status |
|---|---|---|
| **SAS Self-Paced Graduation** | Badge held — `[Add completion date + link]` | Verified (locate file) |
| **Mentoring `1+` L3/L4 Engineers** | `[List mentee level(s), topic, timeframe, outcome]` | `UNVERIFIED — FILL` |
| **Conducting Project Technical Interviews** | `[Approx. count + timeframe]` | `UNVERIFIED — FILL` |
| **Assessment Committee / Katas / TMP Mentor** | `[List any participation or mark "Not yet — plan in Q1"]` | `UNVERIFIED — FILL` |
| **Internal Knowledge Sharing / Tech Talks** | `[List internal Cox/EPAM sessions led + dates]` | `UNVERIFIED — FILL` |
| **Team Coordination (up to 6 members)** | `[List Cox squad size + specific delivery/release ownership]` | `UNVERIFIED — FILL` |

---

## 7. Pre-Submission Authorship Verification Sign-Off
- [ ] Every metric in Section 4 is verified from a real dashboard (or explicitly omitted if unavailable—zero guessing).
- [ ] Every box in submitted Cox diagrams matches real production AWS/Node/TS/DynamoDB (zero Aurora, Fargate, EventBridge, OpenSearch).
- [ ] Personal contribution (`%`) is explicitly and honestly stated in `Artifact description.docx`.
- [ ] Completed one recorded **45-minute private audio authorship cross-exam** defending every diagram, decision, and metric above.
