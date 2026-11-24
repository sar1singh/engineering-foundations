# *"GOING GREEN"* — FULLY RESOLVED B1 REFERENCE SOLUTION & COMPLEXITY ESCALATION LADDER
> **Owner:** Sarwan Singh | **Status:** **STRICTLY PRIVATE EPAM B1 PREP** — NEVER publish or reuse in public videos/repos/portfolio.  
> **Architecture Rule Enforced:** **KB-Compliant Lean Visible Set + Announced View Menu** — upfront visible set contains: (1) C4 L1, (2) Deployment/Security-annotated Lean C4 L2, (3) Compact NFR/Quality Attribute Table with Metrics, (4) 1 Targeted Mini-LLD (State Machine), and (5) 3 ADRs w/ Alternates. Explicitly announce at Minute 14: *"I also have detailed Deployment, Security/STRIDE, Data/Rule-Engine LLD, Cost Estimate, and WBS views ready—which one first?"*

---

## STEP 1 — Requirement Extraction, Contradiction Catch & Pre-Session Questions

### Verbatim Constraint Summary (From `03_going_green_candidate_assessment_email_VERBATIM.txt`)
- **Business:** Large US electronics retailer launching a competitive new electronics recycling/trade-in line (small personal electronics: phones, cameras, etc.).
- **Channels:** Web portal + local mall kiosks.
- **Core Journey:** Customer gets quote → receives mail-in box → ships device → warehouse inspects device → approved (payout) OR revised quote (customer accepts/rejects) → device either **resold** (eBay, etc.) OR **safely recycled/destroyed**.
- **Volatility Driver:** Adding **5–10 new electronic types/month**, each with its own **quoting & inspection rules**; remove device types unused for **12 months**.
- **Scale Reality:** *"Hundreds, hopefully thousands to millions"* BUT actual numbers = **`500` devices/month initially, doubling every quarter**.
- **Hard Constraints:** **6-month MVP** · **US now, Canada in 3 years** · **Existing IAM = Keycloak** · **Payment = wire transfer only** *(contradicts L6 "check"!)* · **Open to cloud (no existing contract)** · **Low availability (business hours preferred)**.

### The 5 Single, Non-Compound Pre-Session Email Questions (Send `48–24h` Before)
1. **[PO — Contradiction L6 vs L13]:** *Line 6 says customers receive a check, while Line 13 says wire transfer only (no cheque)—should we design strictly for electronic bank wire/ACH transfer only?*
2. **[PO — Kiosk Scope]:** *Do mall kiosks only issue quotes and print shipping labels, or must they physically collect and store devices on-site?*
3. **[PO — Re-Quote Rejection]:** *When a customer rejects a revised post-inspection quote, must we ship the device back free of charge or offer free recycling?*
4. **[CTO — Team & Budget]:** *What engineering team size and approximate monthly cloud/vendor budget cap do we have for the 6-month MVP?*
5. **[SA — Existing Landscape]:** *Beyond Keycloak IAM, are there mandatory existing enterprise systems (such as ERP/Finance or Warehouse Management) the MVP must integrate with?*

### Opening Workshop Assumption Log (State & Confirm in Minutes `0–5`)
| ID | Baseline Assumption (If Unanswered Before Session) | Owner | If Stakeholder Overrides Live... |
|---|---|---|---|
| `A1` | Payouts are **electronic bank wire / ACH only** (no paper checks). | `PO` | Swap `PayoutAdapter` to print-check fulfillment partner API (e.g., Lob/Checkbook). |
| `A2` | Mall kiosks are **quote + label-print tablets** (no physical robotic drop-box in MVP). | `PO` | Add locked-bin intake state + provisional hold (never instant payout before inspection). |
| `A3` | Customer rejecting a re-quote gets **free return shipping** (opt-in free recycling also supported). | `PO` | Toggle terminal branch in `Order` state machine; zero structural redesign. |
| `A4` | Resale (`eBay`) is **CSV / manual ops export** in MVP; automated API in Phase 2. | `PO` | Add `ResaleAdapter` worker behind existing `SQS` event when Phase 2 starts. |
| `A5` | Small squad (**4–6 engineers**), familiar with **Node.js / TypeScript on AWS**. | `CTO` | Pivot cleanly to `.NET/Azure` or `Python/GCP` (architecture is style-driven, not cloud-locked). |

---

## STEP 2 — UPFRONT DELIVERABLE #1: C4 Level 1 (System Context)

```mermaid
flowchart LR
    CustWeb["Customer (Web Browser)"]
    CustKiosk["Customer (Mall Kiosk)"]
    Inspector["Warehouse Inspector"]
    OpsAdmin["Business Ops / Admin"]

    Core["Going Green Trade-In Platform<br/>(6-Month MVP — Modular Monolith)"]

    Keycloak["Existing Enterprise IAM<br/>(Keycloak — OIDC/OAuth2)"]
    Carrier["Shipping Carrier API<br/>(Hazmat UN3481 Labels + Webhooks)"]
    IMEI["Stolen / Lock Check API<br/>(GSMA IMEI + Activation Lock)"]
    Payout["Regulated Wire/ACH Payout &<br/>AML/OFAC Sanctions Provider"]
    Notify["Notification Service<br/>(SES Email / SNS SMS)"]
    Resale["Resale Channel<br/>(eBay — CSV MVP / API Ph2)"]
    Recycler["Certified E-Waste Recycler<br/>(Destruction Certificates)"]

    CustWeb -->|"Get quote, accept re-quote, track"| Core
    CustKiosk -->|"Get quote, print label"| Core
    Inspector -->|"Log intake, photos, wipe, grade"| Core
    OpsAdmin -->|"Manage device rules, CSV exports"| Core

    Core <-->|"SSO / RBAC / Kiosk auth"| Keycloak
    Core <-->|"Mail-in & return labels, tracking"| Carrier
    Core <-->|"Verify non-stolen / unlocked"| IMEI
    Core <-->|"Sanctions check + idempotent wire"| Payout
    Core -->|"Quote, re-quote, payout alerts"| Notify
    Core -->|"Approved devices export"| Resale
    Core <-->|"Recycle batch + compliance cert"| Recycler
```

---

## STEP 3 — UPFRONT DELIVERABLE #2 & #2B: Annotated Lean C4 Level 2 + Visible NFR Table

> **Lean + KB-Compliant Rule:** Zero Kafka, zero Redis, zero OpenSearch, zero Kubernetes, zero microservices. Proactively annotate the **Deployment** (US AWS Region / Private Subnets) & **Security** (Keycloak OIDC / TLS 1.3 / KMS / Valet Key) boundaries right on L2, and display the compact **NFR Table** upfront so nothing looks omitted.

```mermaid
flowchart TB
    Web["Customer & Ops Web SPA<br/>(CloudFront+S3 · OIDC Auth Code+PKCE)"]
    Kiosk["Mall Kiosk Tablet<br/>(Anonymous Quote · Device Grant or BFF Confidential Client)"]

    ALB["AWS ALB / API Gateway<br/>(Public Subnet · TLS 1.3 + WAF + Rate Limit)"]

    subgraph VPC["AWS US Region — Private Subnets (VPC Endpoints for S3/SQS · KMS Encryption)"]
        subgraph App["Modular Monolith — Node.js / TypeScript (App Runner / Single Service)"]
            M1["1. Catalog & Rule Engine<br/>(Versioned JSON Rules + 12-mo Retire Cron)"]
            M2["2. Quote & Order State<br/>(Pinned Snapshots + Re-Quote Lifecycle)"]
            M3["3. Logistics Adapter<br/>(Hazmat Box/Return Labels + Webhooks)"]
            M4["4. Inspection & Compliance<br/>(IMEI, Data Wipe, Chain of Custody)"]
            M5["5. Payout & Audit Ledger<br/>(Idempotent Wire, Sanctions, Tax Ledger)"]
        end
        DB[("Amazon RDS PostgreSQL<br/>(Private Subnet · KMS · ACID + JSONB Rules)")]
        SQS[("Amazon SQS + DLQ<br/>(Async Webhooks, Payout Dispatch, Alerts)")]
        Worker["Async Worker Process<br/>(Same Codebase / Worker Mode)"]
    end

    S3[("Amazon S3 (KMS)<br/>(Valet Key Photos + Wipe/Destruction Certs)")]

    Web --> ALB
    Kiosk --> ALB
    ALB --> App

    App <--> DB
    App -->|"Pre-signed URL (Valet Key)"| S3
    InspectorUpload["Inspector Browser (Keycloak RBAC)"] -.->|"Direct photo upload"| S3
    App --> SQS --> Worker --> DB
```

### Compact Visible NFR / Quality Attribute Table (Show Upfront!)
| Quality Attribute | Target Metric / Constraint | Architecture Tactic |
|---|---|---|
| **Time-to-Market** | Hard **6-month MVP** | Modular Monolith + Managed AWS (`App Runner/RDS/SQS/S3`) + Buy Payout/Carrier APIs |
| **Throughput / Scale** | `500/mo` doubling/qtr → `4K/mo` Yr 1 (`<1 RPS`), `64K/mo` Yr 2 (`<15 RPS`) | Stateless horizontal compute + SQS load leveling |
| **Modifiability / Rules** | `5–10` new device types/mo + custom rules + 1-yr retirement | Versioned JSONB Rule Engine + pinned `rule_version_id` snapshots + soft-retire cron |
| **Availability** | Low priority; business hours (`~99.5%–99.8%`, `ASSUMPTION — UNVERIFIED`) | Multi-AZ RDS option + async SQS decoupling from carrier/payout outages |
| **Security & Compliance** | Keycloak IAM, PII/data wipe, stolen IMEI, hazmat, AML/OFAC, state dealer rules | OIDC/PKCE + Kiosk Device Grant/BFF + Valet Key + KMS + zero raw bank storage |
| **Evolution / Region** | US MVP → Canada in 3 years (PIPEDA/EN-FR) | `country_code`/`currency_code`/`locale` schema + IaC regional stack (`ca-central-1`) |

- **Why Relational (`PostgreSQL`) + `JSONB` Instead of Pure NoSQL Here:** Strong ACID transactions are mandatory for financial payout ledgers, strict order state transitions, and ops reporting—while `JSONB` stores flexible per-device rule schemas cleanly without weekly DB migrations!
- **Alternate Stack in Pocket (If CTO Demands Serverless/DynamoDB or Azure):**
  - *AWS Serverless/NoSQL Alt:* `API Gateway + Lambda (5 modular handlers) + DynamoDB (ConditionExpression for state transitions + idempotency) + SQS + S3`.
  - *Azure Alt:* `Azure Front Door + Azure Container Apps (Modular Monolith) + Azure SQL + Azure Service Bus + Blob Storage (SAS Token)`.

---

## STEP 4 — UPFRONT DELIVERABLE #3: 1 Targeted Mini-LLD (Order & Re-Quote State Machine ONLY)

> **Just-Enough + Announced-Menu Rule:** Bring **ONLY Part A (the Order & Re-Quote State Machine)** visible upfront on your canvas. Offer **Part B (Rule Engine Class Design)** and **Part C (DB Tables & APIs)** explicitly in your **Announced View Menu** at Minute 14 and sketch in 2 minutes if selected.

### A. Upfront Visible Mini-LLD — Order & Re-Quote Lifecycle (UML State Diagram)
```mermaid
stateDiagram-v2
    [*] --> QUOTED: Customer gets quote (pins rule_version_id, expires 14d)
    QUOTED --> EXPIRED: 14 days elapsed
    QUOTED --> BOX_DISPATCHED: Customer confirms & hazmat box mailed
    BOX_DISPATCHED --> RECEIVED: Warehouse scans inbound barcode
    RECEIVED --> INTAKE_SCREENING: Run IMEI blacklist & Activation Lock check
    INTAKE_SCREENING --> QUARANTINED: Stolen / iCloud-FRP locked (block payout)
    INTAKE_SCREENING --> INSPECTING: Clean device -> Valet Key photos + NIST Data Wipe
    INSPECTING --> APPROVED: Matches stated condition
    INSPECTING --> REQUOTED: Condition mismatch (revised price via pinned rule_version_id)
    REQUOTED --> APPROVED: Customer accepts revised quote
    REQUOTED --> RETURN_SHIPPED: Customer rejects -> free return box
    REQUOTED --> RECYCLE_APPROVED: Customer rejects -> opts for free recycle
    APPROVED --> PAYOUT_PENDING: AML/OFAC check + enqueue idempotent wire
    PAYOUT_PENDING --> PAID: Wire settled (write immutable payout audit ledger)
    PAID --> LISTED_RESALE: Working unit -> eBay export
    PAID --> CERTIFIED_RECYCLED: Non-working/parts -> recycler + destruction cert
    RECYCLE_APPROVED --> CERTIFIED_RECYCLED: Recycler + destruction cert
```

### B. Announced-Menu LLD (Offer at Minute 14) — Versioned Rule Engine Class Design (Microkernel / Strategy)
- **`DeviceType`**: `id`, `name`, `category`, `countryCode`, `status (ACTIVE | RETIRED)`, `lastReceivedAt` *(daily job sets `RETIRED` if `lastReceivedAt < NOW() - 365 days`; never hard-deletes so historical quotes/audits stay intact!)*.
- **`RuleVersion`**: `versionId`, `deviceTypeId`, `versionNumber`, `effectiveFrom`, `quoteSchemaJson` (questions + base price + condition multipliers), `inspectionChecklistJson` (physical/wipe checks + grade mapping), `createdBy`.
- **`RuleEvaluator` (Strategy Interface)**: `evaluateQuote(ruleVersion, answers) → Money`, `evaluateInspection(ruleVersion, checklist) → {grade, revisedPrice, disposition: RESALE | RECYCLE}`.
- **`QuoteSnapshot` (Immutable)**: `quoteId`, `deviceTypeId`, `ruleVersionId`, `frozenRuleSnapshotJson`, `quotedAmount`, `currencyCode (USD/CAD)`, `expiresAt`. **Guarantee:** Even if Ops edits rules 5× today or retires the device next month, in-flight orders reproduce the exact quote math deterministically.

### C. Core Database Tables & Idempotent API Boundaries (Announced-Menu Reference)
- **Tables (PostgreSQL):** `device_types`, `rule_versions`, `quotes`, `orders` (indexed on `(status, updated_at)` and `(customer_id)`), `inspection_records` (stores `imei_check_ref`, `data_wipe_attested_by`, `s3_photo_keys[]`), `custody_audit_log` (append-only!), `payouts` (`UNIQUE(idempotency_key)` + `provider_tx_id` + `sanctions_status`), `customer_payout_ledger` (append-only audit/compliance ledger).
- **Key APIs:**
  - `POST /v1/quotes` (validates active `RuleVersion`, persists immutable `QuoteSnapshot`).
  - `POST /v1/orders` (`Idempotency-Key` header prevents duplicate box dispatches).
  - `POST /v1/webhooks/carrier` (verifies HMAC signature, enqueues to SQS fast, deduplicates on `event_id`).
  - `POST /v1/orders/{id}/inspection` (RBAC `inspector` role; pre-signed S3 Valet Key upload URLs; optimistic version check `WHERE version = $v` so two inspectors can't double-grade!).

---

## STEP 5 — UPFRONT DELIVERABLE #4: 3 Core ADRs (With Alternates) & 6 Domain Traps

### The 3 Core ADRs (`C-I-S-T` Format)
1. **ADR-01 — Modular Monolith over Microservices:**
   - *Context/Driver:* Hard 6-month MVP + Year 1 traffic is `500 → 4K/mo` (`<1 RPS`).
   - *Decision:* Single deployable Node.js/TS Modular Monolith with 5 strict bounded modules + PostgreSQL + SQS.
   - *Trade-Off/Mitigation:* Shared runtime scaling; mitigated by horizontal stateless instances and clean internal module interfaces (no cross-module table joins) so `Inspection` or `Payout` can be extracted if Year-3 scale/team size demands it.
   - *Pocket Alternate:* Serverless `Lambda` per bounded module if CFO insists on pure pay-per-request cost.
2. **ADR-02 — Data-Driven Versioned Rule Engine (`JSONB` + Strategy) over Hardcoded Device Logic:**
   - *Context/Driver:* `5–10` new device types/month + custom quoting/inspection rules + 12-month retirement + quote reproducibility.
   - *Decision:* Store versioned JSON rule schemas in PostgreSQL `JSONB` managed via Admin UI; pin `rule_version_id` + frozen snapshot on every `Quote`.
   - *Trade-Off/Mitigation:* Risk of bad ops config; mitigated by JSON Schema validation, dry-run preview simulator, and draft → published approval workflow before activation.
   - *Pocket Alternate:* Dedicated Rules Engine (`GoRules` / `Drools`) if Year-2 pricing adds complex multi-table actuarial logic.
3. **ADR-03 — Regulated 3rd-Party Wire/ACH Payout API over Custom Banking Rails:**
   - *Context/Driver:* Zero existing payment capability, wire transfer only, 6-month MVP, AML/OFAC & payout compliance.
   - *Decision:* Integrate a regulated US B2C bank-wire/ACH payout provider behind a `PayoutAdapter` interface with `Idempotency-Key` enforcement and tokenized bank accounts (zero raw bank creds stored locally). *(Note: `Stripe Connect` is **`UNVERIFIED`** for one-off B2C trade-in wires—run a 1-week POC comparing Modern Treasury / Dwolla / direct bank wire API fees & KYC.)*
   - *Trade-Off/Mitigation:* Per-payout transaction fee & provider dependency; mitigated by `PayoutAdapter` abstraction and async SQS dispatch so provider outages never break intake.
   - *Pocket Alternate:* Corporate ERP nightly SFTP batch payout file (Adapter/ACL) if SA mandates using existing enterprise finance rails.

### The 6 Non-Negotiable Physical & Compliance Traps (Mention Concisely When Relevant!)
1. **Data Sanitization & Chain of Custody:** Mandatory factory-reset / NIST 800-88 wipe attestation + immutable custody log (`received → wiped → resold/destroyed`) so customer PII on old phones never leaks.
2. **Stolen / IMEI-Blacklisted / Activation-Locked Devices:** Automated GSMA IMEI check + `Find My` / FRP lock check at intake; quarantine & block payout before inspection passes.
3. **Lithium-Ion Battery Hazmat Shipping (`UN3481`):** Pre-quote screening for swollen/damaged batteries + hazmat-compliant carrier labels on mail-in/return boxes.
4. **AML / OFAC Sanctions Screening:** Screen payout recipients via payout provider before releasing wire transfers.
5. **Payout Tax Reporting & State Secondhand-Dealer Rules (`UNVERIFIED` — Verify With Tax/Legal):** Keep an append-only payout ledger, **verify payout tax/reporting obligations with tax/legal** (do NOT blindly assert `1099-K` applies to direct trade-in purchases of used goods!), and ask PO/Legal about **state secondhand-dealer / pawn-law rules (`UNVERIFIED`: ID capture, holding periods before resale, serial record keeping)**.
6. **Quote Reproducibility:** Pin `rule_version_id` + snapshot on quote creation; soft-retire 12-month inactive devices (`status = RETIRED`) without breaking historical audits.

---

## STEP 6 — ANNOUNCED-MENU DRILL VIEWS (Offer Explicitly at Minute 14!)

1. **Capacity & Growth Math:**
   - Q1: `500/mo` · Q2: `1,000/mo` · Q3: `2,000/mo` · Q4: `4,000/mo` (`~133/day` ≈ **`<0.01` avg RPS**, `<1 RPS` peak including 10:1 quote-to-conversion browsing!).
   - Year 2 (if doubling sustains): `8K → 16K → 32K → 64K/mo` (`~2,100/day`, still `<15 RPS` peak — effortlessly handled by 1 modular monolith + 1 RDS instance!).
   - Photo Storage (Year 1): `4K/mo × 5 photos × 3 MB = 60 GB/mo` (`~720 GB/yr` → S3 Standard to Intelligent-Tiering).
2. **Composite SLA Math (`ASSUMPTION — UNVERIFIED`; verify current AWS SLA docs & internal Keycloak SLO):**
   - Serial Quote/Intake path: `ALB (99.99% assumed) × App Runner/ECS 2-AZ (99.95% assumed) × RDS Single-AZ (99.5% assumed) × Keycloak (99.9% assumed) ≈ 99.34%` (or upgrade RDS to Multi-AZ `99.95%` assumed → **`~99.79%`**).
   - Carrier/Payout/Notification calls run async via `SQS` → third-party downtime does **NOT** multiply into user-facing quote SLA!
3. **AWS Deployment & Security View (Detailed Drill):**
   - Single US region (`us-east-1` or `us-west-2`), 1 VPC across 2 AZs: Public subnets (`ALB` only) + Private subnets (`App`, `Worker`, `RDS`). **Gateway VPC Endpoint for S3** + **Interface Endpoints for SQS/Secrets Manager** (avoids NAT Gateway data fees!). Encryption in transit (`TLS 1.3`) + at rest (`AWS KMS` for RDS/S3/SQS).
   - **Keycloak OAuth2 Flows (Technically Secure):** Web Customers & Ops = `Authorization Code + PKCE`; Mall Kiosks = **Anonymous quote flow** + device identity via **OAuth2 Device Authorization Grant (RFC 8628)** OR a **Backend-for-Frontend (BFF) confidential client** holding credentials server-side *(NEVER put an OAuth2 Client Credentials secret inside a browser SPA!)*; Inspectors = `RBAC` role claims in short-lived JWTs (`15m`).
   - **STRIDE-Lite Top 3 Threats:** Spoofing kiosk/webhooks (`Device Grant/BFF` + `HMAC`), Tampering/Double-Payout (`Idempotency-Key` + `Condition/Version` lock + immutable custody log), Info Disclosure (`Zero raw bank storage`, `Data wipe attestation`, `short-TTL S3 Valet Key`).
4. **Back-of-Envelope Monthly AWS Cost (Year 1 — `ASSUMPTION — UNVERIFIED`; recompute once in AWS Pricing Calculator before mock):**
   - Compute (App Runner / 2 small containers): `~$100–$180` · RDS Postgres (`db.t4g.small` Multi-AZ): `~$70–$120` · S3 + CloudFront + SQS + CloudWatch + KMS: `~$80–$200` → **Total AWS Infra ≈ `$250–$500/mo`** (excluding per-label shipping & per-wire transaction fees).
5. **6-Month WBS, Coarse Estimate & 2-Week POC Plan (5-Person Squad):**
   - **Weeks 1–2 (POC — Exit Criteria Defined):** Validate Keycloak OIDC + kiosk Device Grant/BFF auth, benchmark 2 wire/ACH payout APIs (fees, KYC, sandbox wire), test hazmat label generation, verify state secondhand-dealer & tax-reporting requirements with legal.
   - **Weeks 3–10 (Core Quote & Rules):** Admin Rule Engine (`JSONB` + versioning + dry-run), Customer Web Quote + Carrier mail-in flow.
   - **Weeks 11–18 (Warehouse & Re-Quote):** Intake barcode + IMEI/Lock check + Valet Key photos + Data-wipe attestation + Re-Quote state machine & customer approval portal.
   - **Weeks 19–22 (Payouts, Ledger & Kiosk):** Wire/ACH payout worker + AML/OFAC + compliance/audit ledger + eBay CSV export + Mall Kiosk UI.
   - **Weeks 23–26 (Hardening & Pilot):** Security/STRIDE review, contract & load tests (`10x` Year-2 peak), runbooks/observability, 2-mall US pilot launch.
6. **Year-3 Canada Evolution (EA-Lite):**
   - Schema already stores `country_code`, `currency_code (USD/CAD)`, `locale (en-US/en-CA/fr-CA)`, and country-pluggable carrier/tax/payout adapters. When Canada launches, deploy an IaC regional stack (`ca-central-1`) if PIPEDA/Quebec residency requires in-country PII storage—zero core rewrite.

---

## STEP 7 — COMPLEXITY ESCALATION LADDER (From *Going Green* to Harder Unseen Cases)

Mastering *Going Green* gives you the core B1 pattern. Practice escalating across these 4 levels so NO unseen prompt surprises you:

| Level | Reference Case | New Architectural Pressure Added Beyond *Going Green* | Exact Patterns / Decisions You Add |
|---:|---|---|---|
| **L1 (Baseline)** | **Going Green** *(Real B1 Exam)* | Dynamic rules (`5–10/mo`), 6-mo MVP, `<1 RPS`, Keycloak IAM, wire payouts, physical compliance, US→Canada. | Modular Monolith, Versioned JSONB Rule Engine + Pinned Snapshots, State Machine, Idempotent Payouts, Valet Key, Adapter/ACL. |
| **L2 (Scale + Multi-Tenancy)** | **Online Training SaaS LMS** *(Official KB Case #2)* | `500K` users, **`25K` peak concurrent**, **`10–15 TB` video**, `99.9%` SLA, `<2s` latency, B2C Social + **B2B Multi-Tenant SSO**, heavy employer reporting. | Multi-tenant DB isolation (`tenant_id` + RLS vs schema/pool), `CloudFront` HLS/DASH CDN, `Valet Key` upload → `SQS` → `MediaConvert`, `Redis` catalog cache, **CQRS Read Replica** for heavy B2B reports. |
| **L3 (High Concurrency & Contention)** | **Flash-Sale / Seat-Booking / High-Throughput Ingestion** | `1,000+ RPS` write spikes on hot inventory items, zero overselling, strict SLA, partial downstream failures. | **Optimistic Locking** (`ConditionExpression` / version column) vs **Distributed/Pessimistic Locks**, **Transactional Outbox**, **DynamoDB hot-key sharding / write-sharding**, **Bulkheads**, **Circuit Breaker**, **Rate Limiting**, **Saga** compensating transactions. |
| **L4 (Legacy Modernization + GenAI)** | **10-Yr Legacy Monolith (KB p.8) + Governed GenAI Feature** | `1,000+` legacy UI pages, shared legacy DB, zero-downtime migration requirement + AI workflow (e.g., internal RAG assistant or AI photo grading). | Strategic **DDD Bounded Contexts + ACL**, **Cloud `6 Rs`**, **Strangler Fig + CDC (`Debezium`)**, Expand-and-Contract DB cutover, plus **Governed GenAI** (pre-retrieval ACL-aware RAG, PII redaction, human-in-the-loop approval, provider fallback, token cost cap). |
