# Personal Portfolio & Domain Redesign Specification
> **Location:** `engineering-foundations/04-portfolio/`  
> **Updated:** `2026-12-22` | **Status:** BUILD UNBLOCKED — **Gate G2 scrapped 2026-12-22**. B1 promotion remains paused in `DRAFT` and is not a prerequisite. Hosting is S3 + CloudFront per [AWS_PLATFORM_BASELINE.md](../00-control/AWS_PLATFORM_BASELINE.md). Domain still TBD.
> **Owner:** Sarwan Singh | **Aligned Syllabus:** [B1_HLD_ROADMAP_AND_TOPICS.md](../00-control/B1_HLD_ROADMAP_AND_TOPICS.md)

---

## 1. Why the Legacy Portfolio Is Retired
- The Nov 6 `engineering-foundations/04-portfolio/index.html` used a heavy dark-neon aesthetic that feels cluttered and generic.
- Hiring managers for Software/Solution/GenAI Architect roles and consulting clients trust **clean, bright editorial UX** (Linear Light / Vercel / Stripe Docs minimalist style) backed by real, verifiable engineering proofs.

---

## 2. Hosting & Domain Architecture (`$0/mo` Hosting)
- **Domain:** Purchase personal domain (`sarwansingh.dev`, `sarwansingh.in`, or `sar1s.dev`) via **Cloudflare Registrar** (~`₹800–₹1,200/year`).
- **Hosting:** **Cloudflare Pages** or **GitHub Pages** (`$0/month`, global CDN, auto-SSL).
- **Tech Stack:** Fast static HTML/Tailwind or Next.js/Astro static export, light-first default, crisp typography (`Plus Jakarta Sans` + `Inter` + `JetBrains Mono`), 100 Lighthouse score.

---

## 3. Site Structure (2 Core Pages + Downloadable Resume)

### Page 1 — `/` (Personal Architect Profile & Interactive Resume)
1. **Clean Hero:** Name (`Sarwan Singh`), positioning (*Software Architect · 10+ Years Distributed Backend, AWS & AI Systems*), location (`Delhi NCR / Remote`), **1-Click Download 1-Page A4 PDF Resume**, **LinkedIn**, **GitHub**, **YouTube**, and **Contact Email**.
2. **Verified Impact Strip:** Concise, real verified credentials (**EPAM Systems**, **Niyo Solutions**, **MediaAgility**, **Anthropic Claude Certified Architect – Associate**, **EPAM SAS Self-Paced**). Zero invented metrics.
3. **Core Architectural Focus:** Distributed AWS & Node/TS Architecture · Data & Concurrency Modeling · Cloud Security & Zero-Downtime Delivery · Governed GenAI / RAG Systems.
4. **Career Timeline (BGV-Clean 2016–Present):** Business Context → Architectural Mechanism → Verified Outcome.
5. **Featured Case Studies & Demos Preview:** Top 3 clickable cards linking directly to `/demos`.

### Page 2 — `/demos` (100% Original, NDA-Safe Architecture Case Studies & Proofs)
Aligned directly to the B1-only companion series (`V1 → V10`) in [B1_HLD_ROADMAP_AND_TOPICS.md](../00-control/B1_HLD_ROADMAP_AND_TOPICS.md) + Stage 2 hands-on proofs from [STAGE2_STAGE3_SCALING.md](../00-control/STAGE2_STAGE3_SCALING.md):
1. **Original Architecture Case Study Breakdowns (`V1–V10`):**
   - Each card presents **Business Problem → Quantified FR/NFRs → Minimum Effective C4 L1/L2 & Targeted LLD → 3 ADRs (With Alternates) → Embedded Walkthrough Video → GitHub Repo**.
2. **Original Working Prototypes (Post-Gate G1/G2):**
   - Clean TypeScript/AWS IaC reference architecture + original concurrency/locking benchmark + governed RAG/evals proof (with real measured benchmarks—zero fabricated % claims).

---

## 4. Strict NDA & Confidentiality Guardrail
- **PERMANENT BAN:** Never publish EPAM-internal KB cases, SAS Module 4 verbatim material, the *"Going Green"* assessment scenario, or proprietary Cox Automotive schemas, metrics, or diagrams.
- Every public portfolio case study and video MUST use **100% original, non-confidential scenarios**.
