# EPAM B1 SOFTWARE ARCHITECT — SELF-PACED READINESS-GATED ROADMAP
> **STATUS (2026-12-08): PAUSED IN `DRAFT` (FALLBACK ONLY).** Superseded as active priority by the **External-First Career Plan** in [CAREER_JUMP_PLAN.md](../../lifeos-hq/01-career/CAREER_JUMP_PLAN.md) because EPAM B1 demands heavy non-reusable NDA-locked SAD/diagram prep for a small after-tax raise amid Q1 2027 Cox downsizing risk *(both A4 & B1 carry the same 60-day official notice period)*. Keep this roadmap preserved intact; only un-pause if 15–20 live external applications prove recruiters reject strictly over the "Lead SE" vs "Architect" title.  
> **Owner:** Sarwan Singh (EPAM Grade A4 Lead Software Engineer, 10+ yrs, Node.js / TypeScript / AWS / DynamoDB | Current Fixed CTC: `₹40 LPA` | **60-Day Official Notice** | Holds SAS Self-Paced badge & Anthropic Claude Certified Architect – Associate)  
> **Sole Source of Truth:** [MASTER_ARCHITECT_SYLLABUS.md](MASTER_ARCHITECT_SYLLABUS.md)  
> **Target Track (Paused Fallback):** EPAM B1 **Software Architect (`SwA`)** — Portal Discipline: `Solution Architecture.Software Architecture`  
> **Operating Mode:** **100% Self-Paced, Readiness-Gated** — zero arbitrary calendar deadlines. Advance ONLY when objective readiness checkboxes pass.

---

## 1. The "Ready Before Applying" Submission Law

- **Fast-Scheduling Reality (`UNVERIFIED` — confirm live on EPAM portal / with Manager):** Once you click **`SUBMITTED`**, committee scheduling can occur within **7–10 days**.
- **Portal Rule (`DRAFT` ≠ `SUBMITTED`):** Keep your EPAM Assessment Portal request strictly in **`DRAFT`** while you complete Steps 0–3 below. Click **`SUBMITTED` ONLY when every Bare-Minimum Pre-Submit Readiness Gate is checked off and you are ready to sit the real panel 7 days later.**
- **Revert / Rework Risk:** Discipline Head can revert `SUBMITTED` → `DRAFT`; Committee Head can send `ASSIGNED` artifacts back for **`REWORK`**. Pre-validating clean, real artifacts before clicking `SUBMITTED` prevents rework delays.
- **Strictly Linear Progression (Stage 1 First — Zero Premature Parallel Interviews):**
  - **Stage 1 (NOW — 100% Focus):** External-first prep (4 cheat sheets + 3 frozen micro-demos) and the SarwanLabs AWS baseline. B1 stays in `DRAFT` as a fallback only.
  - **Stage 2 (Hop 1 External Skills, GenAI PoCs & Switch):** Available now on the external-first track — B1 is not a prerequisite — tracked in [STAGE2_STAGE3_SCALING.md](STAGE2_STAGE3_SCALING.md).
  - **Single Queue-Delay Fallback Exception:** ONLY if *after* clicking `SUBMITTED` EPAM confirms an unexpected **2–3+ month queue** AND you have passed all Bare-Minimum B1 Readiness Gates (Steps 0–3), you may begin **Stage 2 skill-building & Evident GenAI PoCs** in parallel while running **1 weekly B1 maintenance mock** so panel sharpness never decays.
- **Gate G2 (Public Content Lock) — scrapped 2026-12-22:** the B1-result hold on public content is removed (`@wethinklate` videos, portfolio redesign, public GitHub PoC repos may go public when ready). The NDA ban still applies: no EPAM KB cases, SAS Module 4 content, *Going Green*, or Cox internals. Private raw 1-take OBS recordings remain the default for rehearsal.

---

## 2. Objective KB-Derived B1 Mock Pass Rubric (No Self-Scored "Passes")

A mock panel counts as a **PASS** ONLY if scored **`≥ 3/4` across ALL 5 KB dimensions** with **ZERO P0 Automatic Fails**:
1. **Abstract Thinking & Viewpoint Clarity** (KB p.3–4): Clean C4 L1, Deployment/Security-annotated Lean C4 L2, visible NFR/QA table with metrics, 1 Targeted Mini-LLD, and explicit **Announced View Menu**.
2. **Discovery & Live Refinement Under Change** (KB p.7): Asks sharp, single, non-compound questions and updates diagrams/assumptions live when stakeholders change constraints.
3. **Justified Tech Choices With Alternates** (KB p.4): Every ADR states Gain vs. Sacrifice + 1 viable alternate when Proposal A is declined.
4. **Non-Technical Stakeholder Clarity** (Handoff p.2): Translates core trade-offs cleanly for CEO/CFO/PO without jargon.
5. **Leadership & Actionable Closure** (Handoff p.2): Drives the 40-min workshop to written Decisions & Action Items.

### Automatic P0 Fail Conditions (Instant Fail Regardless of Score)
1. Citing ANY invented/unverified Cox metric or nonexistent service (`2,500 RPS`, `45M`, `Aurora`, `ECS Fargate`, `EventBridge`, `OpenSearch`, `ElastiCache`).
2. Ignoring or brushing off a live stakeholder curveball without updating the diagram or Assumption Log.
3. Failing to answer a Deployment (`VPC/Subnets/Endpoints/IAM/KMS`) or Security (`OAuth2/OIDC/STRIDE-lite`) probe.
4. Including pre-2-year engagements (`Niyo`, `ICICI`, `Arrakis`) in B1 Self-Presentation slides.

---

## 3. Bare-Minimum B1 Readiness Checklist (Complete Steps 0–3 BEFORE Clicking `SUBMITTED`)

> **Effort Weights Enforced Across Prep:** Workshop/Mocks `30%` · Data/AWS/Security `20%` · Documentation/Views/SAD/WBS/Estimation `15%` · Styles/Patterns/NFR Tactics `15%` · GenAI `8%` (Level 2/5) · Leadership/Business/EA/SDLC `7%` · DDD/Microservices/Migration `5%` *(plus dedicated artifact consolidation time separate from technical study)*.

### Step 0 — Portal & Artifact Grounding (Do First)
- [ ] **Live KB Check (`UNVERIFIED` Policy Audit):** Verify live `kb.epam.com` SA Assessment space rules for `SwA` (`Solution Architecture.Software Architecture`) — confirm current queue time, SAS replacement rule, Tech Copilot availability, and 24h draft policy.
- [ ] **Eligibility Confirmation:** Confirm with Line Manager: EPAM Profile Score (`≥80`), last 6-month productive utilization (`≥70%`), and how the `"Tech Lead on 2+ projects in past 3 years"` gate applies to your Cox workstreams.
- [ ] **SAS Graduate Work Located:** Locate your **SAS Self-Paced graduate work** file and verify its completion date falls inside EPAM's 2-year window.
- [ ] **Cox Reality Captured:** Populate [COX_REALITY_CAPTURE_TEMPLATE.md](COX_REALITY_CAPTURE_TEMPLATE.md) strictly from real Cox wiki pages + live **CloudWatch / Grafana** dashboards (**AWS + Node.js/TypeScript + Amazon DynamoDB ONLY** — zero Aurora, Fargate, EventBridge, OpenSearch, or ElastiCache; zero invented metrics).
- [ ] **Keep Portal Request in `DRAFT`:** Create or maintain the portal request in `DRAFT` ONLY until Step 3 passes.

### Step 1 — Defensible Submission Pack
- [ ] **Consolidated SA Artifacts:** Package your **SAS Self-Paced graduate work** + clean, consolidated real **Cox wiki/architecture docs & diagrams** (explicitly stating your personal authored share `%`; start authoring a `≥75%`-owned Cox SAD/SARR for future `SwA → SA I` Production-Based track).
- [ ] **`<10m` Self-Presentation Deck:** `1–2` slides for intro + extra-mile contributions (SAS, mentoring, interviewing, internal knowledge sharing) + `2–3` slides on real **Cox Automotive** architectural activities from the **last 2 years ONLY** (zero Niyo/ICICI/Arrakis slides).
- [ ] **Mandatory Forms:** Complete `Artifact description.docx` (honest personal attribution) + `Confirmation.docx` (rules acceptance + primary technical domain & practice).
- [ ] **Quality Pre-Check:** Validate SA artifacts through **EPAM Technology Copilot for Artifact Quality Validation** (if active on live portal) and resolve flagged issues.

### Step 2 — Bare-Minimum Technical Pass Tests (Weighted B1 Core ONLY)
- [ ] **B2 — Data, AWS Deployment, Security & Production Eng (`20%`):**
  - DynamoDB PK/SK/GSI/hot-partition & `ConditionExpression` design.
  - RDBMS indexing & all **5 SQL isolation anomalies (including Write Skew)**.
  - AWS VPC, public/private subnets, VPC Endpoints vs NAT Gateway, IAM least privilege, KMS envelope encryption (5-min sketch).
  - STRIDE-lite threat model + OAuth2/OIDC flows (`Auth Code + PKCE` for Web/Ops; **Kiosk Anonymous Quote + Device Authorization Grant or BFF Confidential Client** — never Client Credentials secret in browser JS; `Client Credentials` strictly server-to-server).
  - Back-of-envelope sizing & AWS Pricing Calculator cost check.
  - Node.js concurrency (event loop blocking, async I/O, locking) + distributed failure tracing (correlation IDs / OpenTelemetry) + testing/contract strategy.
- [ ] **B3 — Documentation, Views, Governance & Estimation (`15%`):**
  - EPAM SAD & SARR section structures.
  - Upfront visible set: C4 L1, Deployment/Security-annotated Lean C4 L2, visible NFR/QA table with metrics, 1 Targeted Mini-LLD, 3 ADRs w/ alternates + **Announced View Menu** (Deployment, Security/STRIDE, Data/Rule-Engine LLD, Cost, WBS).
  - WBS, coarse estimation, 2-week POC plan, ATAM-lite review, and EA-lite (baseline/target, capability map, roadmap).
- [ ] **B4 — Styles, Patterns, LLD & NFR Tactics (`15%`):**
  - Complete SAS Mod 4 styles (Monolith, Layered, Microservices, EDA Mediator/Broker, Microkernel, REST/HATEOAS, Big Data, MACH, Headless, Data Mesh, Nanoservices), GoF + Hohpe & Woolf EIPs (`DLQ` vs `Invalid Message Channel`), Hanmer Fault Tolerance, Zero-Downtime Releases (`Blue-Green`, `Canary`, `Feature Flags`).
  - Composite SLA math (serial vs parallel + async decoupling; all assumed SLAs explicitly labeled `ASSUMPTION — UNVERIFIED`).
  - Targeted LLD for a versioned Rule Engine (Class + Order/Re-Quote State Machine) + API versioning/idempotency/webhook HMAC.
- [ ] **B5 — GenAI & AI Architecture (`8%` — B1 Level 2/5 Bar, ZERO Pre-B1 Coding PoC Required):**
  - `Applied GenAI for SDLC` governance (no client-data leakage, IP, verification).
  - Pass 2 timed 5-min whiteboard decision drills: (1) Governed Enterprise RAG (Managed vs OSS vs Private, Prompting vs RAG vs Fine-Tuning, pre-retrieval RBAC, PII, OWASP LLM), and (2) *Going Green* AI photo-grading curveball (accuracy, human-in-the-loop override, cost, fallback).
  - Know all 6 **Random Curveball Awareness Shield** 60-sec answers cold.
- [ ] **B6 — Leadership, Business, SDLC & People-Dev Evidence (`7%`):**
  - Pass 4 stakeholder pushback drills (`CFO`, `CISO`, `Legal`, `Product` / rejected Proposal A) in `<90s` (`C-I-S-T`).
  - Complete People-Development & SDLC Evidence Log (`1+` mentored L3/L4, interviewing, internal tech talks, squad coordination up to 6 members; actively schedule 1 internal talk/mentoring/interviewing contribution if log is thin).
- [ ] **B7 — DDD, Microservices & Cloud Migration (`5%`):**
  - Bounded Contexts, Context Maps (`ACL`, `Shared Kernel`, `OHS`), `6 Rs`, and Strangler Fig + CDC phased cutover with rollback criteria.

### Step 3 — Minimum Combat Validation (Required BEFORE Clicking `SUBMITTED`)
- [ ] **Real Authorship Defense:** Pass **1 recorded 45-min real-Cox + SAS authorship cross-exam** (private audio; zero invented metrics; clear personal authored share `%`).
- [ ] **Mock Panel Validation:** Pass **2 consecutive timed 100-min mock panels** (*Going Green* + *KB Online Training SaaS LMS* or unseen case) scored `≥ 3/4` across all 5 KB rubric dimensions with **ZERO P0 auto-fails**, editing your Excalidraw board live and explicitly delivering the **Announced View Menu**.

---

## 4. Step 4 — Click `SUBMITTED` → 7–10 Day Final Sharpening Window

Once Steps 0–3 are all checked off:
1. Confirm readiness with your Line Manager and flip the portal request from `DRAFT` → **`SUBMITTED`**.
2. **Book 1–2 Recorded HUMAN-Evaluated Mocks** (Senior SA, Architectural Katas peer, or Line Manager) on a **truly unseen prompt** (never self-authored) scored against the 5-dimension KB rubric above.
3. **Execute the `72h → 0h` Pre-Session Checklist** ([B1_CASE_STUDY_PLAYBOOK.md](B1_CASE_STUDY_PLAYBOOK.md)):
   - Confirm directly with Committee Head whether a **24h draft** is expected.
   - Email max **5 single, non-compound questions** (`PO / CTO / SA`).
   - Prepare your editable Excalidraw canvas with the **Upfront Visible Set** (C4 L1, Deployment/Security-annotated Lean C4 L2, NFR/QA table, 1 Targeted Mini-LLD, 3 ADRs w/ alternates) + **Announced View Menu** ready.
4. **Post-Session (`≤7` Business Days Feedback via Manager):**
   - **B1 cleared (if you ever pursue it):** Stage 2 is available regardless — external-first is the primary track and Gate G2 was scrapped 2026-12-22. Proceed to [STAGE2_STAGE3_SCALING.md](STAGE2_STAGE3_SCALING.md).
   - **Improvement Plan / Re-Assessment:** Re-assessment is full scope (KB p.9); add an explicit slide in Self-Presentation addressing every feedback item (KB p.3) and close every gap before touching Stage 2.

---

## 5. Risk Register

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| **1. Legacy KB Export Is Stale (Current Policy Changed)** | High | High | Complete Step 0 live `kb.epam.com` check before preparing submission forms. |
| **2. Clicking `SUBMITTED` Too Early → Panel in 7–10 Days Unprepared** | High | Critical | Enforce **Ready Before Applying Law**: stay in `DRAFT` until Steps 0–3 are 100% checked off. |
| **3. Discipline Head Revert (`DRAFT`) or Committee Head `REWORK`** | Medium | High | Pre-validate real last-2-year Cox + SAS artifacts via **EPAM Tech Copilot**; state personal authored `%` honestly. |
| **4. Failing `"2+ Projects as Tech Lead in 3 Years"` Gate** | Medium | High | Confirm with Line Manager in Step 0 whether distinct Cox workstreams qualify; document clearly in `Artifact description.docx`. |
| **5. Unexpected 2–3+ Month Queue After Clicking `SUBMITTED`** | Medium | Medium | Trigger the **Single Queue-Delay Fallback**: keep 1 weekly B1 maintenance mock + start Stage 2 skill-building/PoCs only after all Steps 0–3 gates are passed. |
| **6. Unverified Cox Metrics or Legacy App Data Leaking Into Panel** | High | Critical | `apps/internal-track-accelerator/` is **QUARANTINED**; pull metrics ONLY from live CloudWatch/Grafana in `COX_REALITY_CAPTURE_TEMPLATE.md`. |
| **7. Silent Omissions (Hiding Required Views) OR Diagram Bloat** | High | High | Always show C4 L1, Deployment/Security-annotated Lean C4 L2, visible NFR table, 1 Mini-LLD, 3 ADRs + speak the **Announced View Menu** at Minute 14. |
| **8. Premature Stage 2 / Public Content Distraction or NDA Leak** | Medium | Critical | Stage 2 no longer waits on B1 (external-first is primary) and public content is not B1-gated (Gate G2 scrapped 2026-12-22); keep `b1-raw-references/` git-ignored and respect the NDA ban. |
