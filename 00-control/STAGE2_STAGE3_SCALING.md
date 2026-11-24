# STAGE 2 (HOP 1) & STAGE 3 (HOP 2) — NON-FAANG ARCHITECT SCALING PLAN (POST-B1 ONLY)
> **Owner:** Sarwan Singh (Baseline Today: EPAM A4 Lead SE, `₹40 LPA` fixed, 10+ yrs Node.js/TypeScript/AWS, holds SAS Self-Paced badge & Anthropic Claude Certified Architect – Associate)  
> **Strict Unlock Law:** **Stage 2 unlocks ONLY after clearing EPAM B1 Software Architect (`SwA`)** (Stage 1 100% first — zero premature parallel interviews!).  
> **Single Queue-Delay Fallback Exception:** ONLY if *after* clicking `SUBMITTED` EPAM confirms an unexpected **2–3+ month queue** AND all Bare-Minimum B1 Readiness Gates (Steps 0–3 in [PLAN_4_MONTH.md](PLAN_4_MONTH.md)) are passed, Stage 2 skill-building & Evident GenAI PoCs may start in parallel while keeping **1 weekly B1 maintenance mock**.  
> **Gate G2 (Public Content Lock — INTACT):** ALL public GitHub repos, portfolio launches, and YouTube authority remain **FROZEN until after the B1 result**.

---

## 1. The Realistic 2-Hop Non-FAANG Architecture Trajectory (Zero FAANG LeetCode-Hard Marathons)

> **HONESTY RULE:** Every compensation, hike %, certification code, and employer remote-availability number below is explicitly marked **`UNVERIFIED`** until validated via live Manager/HR confirmation or 5 live JDs + recruiter calls.

| Hop / Stage | Target Title & Positioning | Realistic Fixed CTC | Total Comp (TC) | Status & Key Unlock Levers |
|---|---|---|---|---|
| **Baseline (Now)** | EPAM Grade A4 Lead Software Engineer | **`₹40 LPA` Fixed** *(verified)* | `₹40 LPA` baseline | Holds SAS Self-Paced + Claude Certified Architect – Associate |
| **Hop 0 — Stage 1 (NOW)** | **EPAM B1 Software Architect (`SwA`)** | `~₹46–48 LPA` Fixed *(est. ~15–20% promo raise)* | `~₹46–48 LPA` | **`UNVERIFIED`** — confirm exact promo % & cycle effective date with Manager/HR |
| **Hop 1 — Stage 2 (External Switch Post-B1)** | **Senior Software / Solution / Cloud-AI Architect** *(Cloud/Data/AI Vendor SA, Remote US Staff-Arch, or Tier-A GCC/Product)* | **Stretch Target: `₹75–80 LPA` Fixed**<br>*(Base-case: `₹62–72 LPA` Fixed · Walk-away floor: `₹55–60 LPA` Fixed)* | **`₹90L – ₹1.25 Cr` TC** *(Base-case: `₹75L – ₹1.05 Cr` TC)* | **`UNVERIFIED`** — validate via 5 live JDs + recruiter calls before anchoring |
| **Hop 2 — Stage 3 (`18–24` Mos Post-Hop 1)** | **Principal Architect / Principal Cloud-AI Solutions Architect / Senior EM** | **`₹90L – ₹1.1 Cr+` Fixed** | **`₹1.4 – ₹2.0 Cr` TC** | **`UNVERIFIED`** — requires earning Hop-1 scope checklist below |

### Honest Market Calibration Note (Read Before Negotiating Hop 1)
Coming from `~₹46–48 LPA` post-B1 fixed without grinding FAANG LeetCode-Hard loops:
- **`₹62–72 LPA` Fixed (`₹75L–₹1.05 Cr` TC)** is the realistic **base-case band** (`UNVERIFIED`).
- **`₹55–60 LPA` Fixed** is the **walk-away floor** (`UNVERIFIED`).
- **`₹75–80 LPA` Fixed (`₹90L–₹1.25 Cr` TC)** is the **upper stretch target** — achievable **ONLY** by stacking all three levers together:
  1. Targeting **high-band non-FAANG employer categories** (Cloud/Data/AI Vendor Senior SAs, Remote US EOR/Contract Staff-Architects, and Tier-A GCCs/Product — see [CAREER_JUMP_PLAN.md](../../lifeos-hq/01-career/CAREER_JUMP_PLAN.md)),
  2. Running **2+ competing offers** inside the same negotiation window, AND
  3. Demonstrating **2 evident, live-runnable hands-on GenAI + AWS architecture PoCs/demos** alongside practical TypeScript LLD and live production RCA.

---

## 2. STAGE 2 (HOP 1) — External Architect Execution Pillars (Post-B1)

### 2.1 Market Validation Gate (MANDATORY BEFORE BUILDING OR GRINDING)
1. **Collect 5 Live Target Job Descriptions** matching your work-mode filters (**100% Remote** or **Delhi NCR Hybrid**; zero relocation to BLR/HYD) prioritized across **Cloud/Data/AI Vendors + Tier-A GCCs/Product**.
2. **Confirm Exact Interview Loops Directly With Recruiters / Referrals** for all 5 targets:
   - Is **DSA / LeetCode** required? (Never assume zero DSA—verify per company.)
   - Is **TypeScript/Node.js Machine Coding / LLD** tested?
   - Is **Customer SA Workshop / Live PoC Demo Pitch** tested?
   - Are **GenAI / AI Systems Design** & **Live Production RCA** tested?
   - What is the budgeted **Fixed vs Total Comp band**, and do they accept **60-day notice / buyout**?
3. **Output:** A verified 5-company Loop & Band Matrix replacing every `UNVERIFIED` assumption below.

---

### 2.2 The 7 Stage 2 Technical, GenAI PoC & Customer-SA Pillars

| Pillar | Scope & Concrete Deliverables | Objective Pass Criteria |
|---|---|---|
| **1. TypeScript Machine-Coding & Loop-Scoped DSA** | **Machine Coding (TypeScript, 60-min timed, clean SOLID + unit tests):**<br>1. In-memory KV Store with TTL expiry, lazy/active eviction & LRU bound.<br>2. Async-safe Rate Limiter (Token Bucket + Sliding Window Log/Counter).<br>3. Async Job Scheduler with concurrency limits, retries + backoff, idempotency & DLQ.<br>4. Versioned Rule Evaluation Engine (extensible predicates + audit trace).<br>**DSA Refresh:** Strictly scoped ONLY to patterns confirmed in the 5-JD Loop Matrix (no blind FAANG LeetCode-Hard marathons). | Complete all 4 TypeScript machine-coding problems cleanly in `<60m` each with unit tests and complexity trade-offs; clear any recruiter-confirmed DSA screen. |
| **2. Cloud Depth, Certifications, IaC & SRE Reliability** | - **Primary Cert:** **AWS Certified Solutions Architect – Associate (`SAA-C03` or current code — `UNVERIFIED` verify at booking)** — closes deep VPC networking, Transit Gateway/PrivateLink, IAM policies, KMS, DynamoDB/RDS tuning, and FinOps.<br>- **Optional High-Signal Differentiator (for `₹75–80L` Fixed Cloud/SA roles):** **AWS Certified Solutions Architect – Professional (`SAP-C02` or current code — `UNVERIFIED`)**.<br>- **IaC:** Deploy 1 clean reusable module in **Terraform** or **AWS CDK (TypeScript)** with remote state locking, least-privilege IAM, and drift check.<br>- **Observability & SRE:** OpenTelemetry traces/metrics, `SLI / SLO / Error Budgets`, burn-rate alerts. | Pass AWS SAA practice exams (`≥80%`) + deploy/destroy clean IaC stack for Evident PoC #1 + articulate SLO/error-budget policy cleanly. |
| **3. Live Troubleshooting & Production RCA Drills** | Timed 20-min incident simulations:<br>1. **Node.js Event-Loop Lag:** Sudden P99 spike to 8s at 40% CPU (sync JSON/crypto/regex, flamegraph diagnosis).<br>2. **Memory Leaks:** Periodic OOMKill (unbounded cache/event listeners, heap snapshot diff).<br>3. **Slow Queries & Hot Partitions:** RDS lock contention / missing composite index & DynamoDB hot partition throttling.<br>4. **Poison Messages:** SQS/Kafka consumer crash loop causing queue backlog & retry storm. | Identify root cause, stop-bleeding mitigation, permanent fix, and preventive guardrail in `<15m` per incident. |
| **4. Bar-Raiser Project Deep-Dive Stories (100% Real Artifacts)** | Verified `STAR-T` bank strictly from real deliveries (external interviews allow full career span):<br>- **Cox Automotive:** Real metrics & decisions from [COX_REALITY_CAPTURE_TEMPLATE.md](COX_REALITY_CAPTURE_TEMPLATE.md) (anonymized for NDA compliance).<br>- **Niyo:** *"Invest the Change"* event-driven engine (`SQS/SNS/Lambda/Kafka`), NiyoX integration, Morningstar NAV.<br>- **MediaAgility:** Arrakis `100K+` concurrent VM compute engine & ICICI UPI fee platform.<br>- **Career Gap (`Nov 2022–Jul 2023`):** Concise, consistent factual narrative ready for HR/BGV. | Deliver 4 end-to-end 10-min deep-dives surviving 5 levels of *"Why?"* probing with zero invented metrics. |
| **5. MANDATORY Evident Hands-On GenAI Architecture Demos / PoCs (Intermediate → Advanced)** | **NOT whiteboard-only!** Build **2 verifiable, NDA-safe reference demos** privately post-B1 for live screen-share in external interviews (publish publicly on GitHub/portfolio ONLY after Gate G2 / B1 result):<br><br>**Evident PoC #1 — Governed Enterprise RAG & Automated CI Eval Harness (`TypeScript/Node.js + AWS Bedrock or Anthropic API + pgvector/OpenSearch + Terraform/AWS CDK`):**<br>- Multi-tenant **pre-retrieval ACL/RBAC** metadata filtering (proving unauthorized chunks are never retrieved),<br>- Hybrid retrieval (`BM25` + dense vector) + reranking + incremental document ingest/deletion,<br>- PII redaction + **indirect prompt-injection** defense (untrusted-data isolation + input/output guardrails),<br>- Automated **CI Evaluation Harness** (golden dataset measuring retrieval recall/hit-rate, groundedness/faithfulness, P95 latency — blocks deploy on regression),<br>- **Per-Tenant Cost Ledger & Telemetry Dashboard** measuring real token spend/query, TTFT, and actual prompt/semantic cache hit-rate *(zero invented `%` claims!)*.<br><br>**Evident PoC #2 — Guardrailed Enterprise Agentic Workflow (`Deterministic State Machine + Tool Governance + MCP Adapter`):**<br>- Explicit checkpointed state machine (zero unconstrained infinite ReAct loops),<br>- Strict JSON Schema validation on every tool input/output + allowlisted tools,<br>- **Idempotency keys** on all mutating tools + **human-in-the-loop approval gate** before destructive/financial actions,<br>- Hard max-step & token-budget circuit breakers,<br>- **Model routing & multi-provider fallback** (fast/cheap classifier/router → frontier reasoning model; graceful fallback on provider outage/rate-limit),<br>- OpenTelemetry trace + token/cost ledger per workflow run,<br>- **MCP (`Model Context Protocol`)** implemented cleanly as ONE modular tool-transport adapter — NOT the centerpiece. | **Both PoCs MUST:**<br>1. Run live cleanly,<br>2. Include a **1-page ADR** + **threat model** + **real measured benchmark report** (latency, eval pass rate, cost per 1K runs), AND<br>3. Survive a **15-min live screen-share cross-exam** in a Stage 2 interview. |
| **6. Domain-Specific System Design Practice** | 4 timed HLD mocks tailored directly to your 5 validated target employers (e.g., Cloud/Data Platform Architecture, Automotive Digital Retail, Fintech/Payments Ledger, Multi-Tenant Enterprise SaaS). | Pass 4 domain-aligned HLD + LLD mocks calibrated to target vendor/GCC bar. |
| **7. Customer SA Workshop, PoC Pitching & Executive Objection Handling** | **Bridges EPAM B1 directly to High-Pay Cloud/AI Vendor Senior SA & Principal GCC loops:**<br>- Timed **30-min mock customer technical discovery** → live whiteboard HLD → **live PoC screen-share walkthrough** (using Evident PoC #1 or #2) → **TCO/ROI business case** & security/compliance/lock-in objection handling (`CFO / CISO / VP Eng`). | Deliver 2 full 45-min mock Customer SA Pitch + Live PoC Demo + Executive Objection Handling sessions cleanly. |

---

### 2.3 Negotiation Script & 60-Day Notice Buyout Plan
1. **Recruiter Screen (Never Anchor Low Off `₹40L`):**
   - *"I am targeting Senior Software / Cloud-AI Solutions Architect roles where compensation reflects 10+ years of AWS/distributed backend architecture, my Software Architect title, and hands-on governed GenAI systems. What is the fixed and total-comp band budgeted for this role?"*
2. **Competing-Offer Leverage (Required for `₹75–80L` Fixed Stretch):**
   - Schedule Tier-B high-hit-rate loops slightly ahead of Tier-A / Cloud-AI Vendor final rounds so you hold written offer #1 when negotiating offer #2.
   - Always negotiate **Fixed Base FIRST**; treat variable/ESOPs separately.
3. **60-Day Notice & Buyout Playbook:**
   - Verify EPAM India's exact notice buyout / early-release clause in your employment contract (`UNVERIFIED` — confirm before interviewing).
   - State transparently early: *"Official notice is 60 days; early release / buyout is negotiable with clean project transition."* Request buyout reimbursement or a clean 45–60 day start date.

---

## 3. STAGE 3 (HOP 2 — 18–24 Months Post-Hop 1) — Principal Architect, Senior EM & Consulting

### Mandatory Hop-1 Scope Accumulation Checklist (Must Earn *During* Hop 1 to Qualify for Hop 2)
- [ ] **Multi-Team Architecture Ownership:** Owned cross-cutting architecture across **2–4+ engineering squads**.
- [ ] **Measurable Business / FinOps Impact:** Quantified production GenAI or AWS cost/revenue/reliability outcomes.
- [ ] **Architecture Review Board (ARB) Leadership:** Authored standards, led peer architecture reviews, mentored senior/lead engineers.
- [ ] **Executive / VP Stakeholder Sponsorship:** Direct credibility with VP Engineering / CTO / CISO / CFO.

### The 6 Stage 3 Capabilities (`₹90L–₹1.1 Cr+` Fixed / `₹1.4–₹2.0 Cr` TC — `UNVERIFIED`)
| Pillar | Concrete Capabilities & Deliverables |
|---|---|
| **1. Enterprise Architecture (EA) Depth** | Business Capability Maps (L1–L3), Target Operating Models (TOM — org/team topology + governance), multi-year Transformation Roadmaps, baseline-to-target gap analysis. |
| **2. Unbiased Vendor & Model Evaluation** | Weighted 3-year TCO RFP/RFI scorecards, lock-in & exit-cost modeling, SLA/support/compliance comparison. |
| **3. FinOps Governance at Portfolio Scale** | Cloud tagging & chargeback governance, unit economics dashboards (`cost per customer / order / 1K LLM calls`), commitment governance (Savings Plans/RIs), automated anomaly budgets. |
| **4. C-Suite Negotiation (`CFO / CISO / Legal / Product`)** | Board-level framing: CapEx vs OpEx & payback period (`CFO`), blast-radius & audit posture (`CISO`), DPA/IP/sovereignty (`Legal`), opportunity cost & time-to-market (`Product`). |
| **5. Public Authority Plan (Opens Strictly Post-Gate G2)** | Publish 100% original, non-confidential architectures, measured PoC benchmarks, and the `V0 → V10` evergreen series ([B1_HLD_ROADMAP_AND_TOPICS.md](B1_HLD_ROADMAP_AND_TOPICS.md)) — **ZERO EPAM KB cases, ZERO SAS Mod 4 slides, ZERO *Going Green*, ZERO Cox internals.** |
| **6. Enterprise AI Platform & Governance** | Centralized **Enterprise AI Gateway** & multi-BU FinOps chargeback; model evaluation & vendor-lock-in exit scorecards; regulatory AI governance (**`ISO 42001` / `EU AI Act` / `DPDP` / `SOC2`** — `UNVERIFIED`, verify current requirements); production red-teaming & model/data drift monitoring; **fine-tuning vs. distillation vs. self-hosted OSS** TCO modeling; and **CFO/Board-level AI ROI payback cases**. |
