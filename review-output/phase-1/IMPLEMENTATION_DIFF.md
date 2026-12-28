# Implementation Diff — SarwanLabs Phase 1

- Branch: `feat/sarwanlabs-stitch`
- Base: `8460eb792cf91ef28b28a369eb1724ad760707f4`
- HEAD: `8460eb792cf91ef28b28a369eb1724ad760707f4`
- Commits since base: `0`
- Scope: tracked changes vs base + new untracked implementation files (excluding `review-output/`, `docs/phase1/`, generated `node_modules/`, `.next/`, `out/`).
- Generated: 2026-12-27T10:47:07Z

## 1. git diff --stat

```text
 .github/workflows/sarwanlabs-ci.yml                |  17 +-
 04-portfolio/PORTFOLIO_REDESIGN_SPEC.md            | 114 ++++--
 .../Sarwan_Singh_Software_Architect_Resume.pdf     | Bin 475193 -> 0 bytes
 04-portfolio/assets/proj-arrakis.png               | Bin 19822 -> 0 bytes
 04-portfolio/assets/proj-cox.png                   | Bin 19198 -> 0 bytes
 04-portfolio/assets/proj-icici.png                 | Bin 18498 -> 0 bytes
 04-portfolio/assets/proj-niyo.png                  | Bin 19039 -> 0 bytes
 .../shiplink-zero-login-status-portal.md           | 127 -------
 04-portfolio/sarwanlabs/app/architecture/page.tsx  |  24 +-
 04-portfolio/sarwanlabs/app/globals.css            | 396 +++++++++++++++++----
 04-portfolio/sarwanlabs/app/layout.tsx             |  15 +-
 04-portfolio/sarwanlabs/app/page.tsx               |  82 +++--
 .../sarwanlabs/app/projects/[slug]/page.tsx        |  75 +---
 04-portfolio/sarwanlabs/app/projects/page.tsx      |  44 +--
 04-portfolio/sarwanlabs/app/resume/page.tsx        |  23 +-
 04-portfolio/sarwanlabs/components/site-footer.tsx |  14 +-
 04-portfolio/sarwanlabs/components/site-header.tsx |  87 ++++-
 04-portfolio/sarwanlabs/lib/content.test.ts        |  18 +-
 04-portfolio/sarwanlabs/lib/navigation.test.ts     |  44 ++-
 04-portfolio/sarwanlabs/lib/navigation.ts          |  16 +-
 04-portfolio/sarwanlabs/public/resume.pdf          | Bin 475193 -> 0 bytes
 README.md                                          |   6 +-
 docs/phase0/AUDIT_AND_SPEC.md                      |  26 +-
 docs/phase0/PR3_REVIEW_REPORT.md                   |  36 +-
 docs/phase0/SCRUB_LOG.md                           |  14 +-
 25 files changed, 729 insertions(+), 449 deletions(-)
```

## 2. git diff --check

```text
(no output above means no whitespace errors)
```

## 3. git diff --summary

```text
 delete mode 100644 04-portfolio/Sarwan_Singh_Software_Architect_Resume.pdf
 delete mode 100644 04-portfolio/assets/proj-arrakis.png
 delete mode 100644 04-portfolio/assets/proj-cox.png
 delete mode 100644 04-portfolio/assets/proj-icici.png
 delete mode 100644 04-portfolio/assets/proj-niyo.png
 delete mode 100644 04-portfolio/case-studies/shiplink-zero-login-status-portal.md
 delete mode 100644 04-portfolio/sarwanlabs/public/resume.pdf
```

## 4. Full tracked-file diff (relative to base)

```diff
diff --git a/.github/workflows/sarwanlabs-ci.yml b/.github/workflows/sarwanlabs-ci.yml
index 303ec3f..2179dbd 100644
--- a/.github/workflows/sarwanlabs-ci.yml
+++ b/.github/workflows/sarwanlabs-ci.yml
@@ -32,12 +32,23 @@ jobs:
           test -f out/architecture/index.html
           test -f out/writing/index.html
           test -f out/resume/index.html
-          test -f out/resume.pdf
           test -f out/contact/index.html
+          test -f out/systems-lab/index.html
+          test -f out/case-studies/index.html
+          test -f out/case-studies/concurrent-seat-booking/index.html
+          test -f out/case-studies/outbox-resilience-observability/index.html
+          test -f out/case-studies/governed-rag-llm-gateway/index.html
+          test -f out/case-studies/automotive-digital-retail/index.html
+          test -f out/case-studies/wealth-platform-microservices/index.html
+          test -f out/case-studies/university-fee-payments/index.html
+          test -f out/projects/index.html
+          test -f out/projects/concurrent-seat-booking/index.html

   guard:
     runs-on: ubuntu-latest
     steps:
       - uses: actions/checkout@v4
-      - name: Scan public paths for confidential content
-        run: bash scripts/check-no-confidential-content.sh
+      - name: Install PDF text extraction
+        run: sudo apt-get update && sudo apt-get install -y poppler-utils
+      - name: Run privacy gate
+        run: bash scripts/check-privacy.sh
\ No newline at end of file
diff --git a/04-portfolio/PORTFOLIO_REDESIGN_SPEC.md b/04-portfolio/PORTFOLIO_REDESIGN_SPEC.md
index 0c43846..5d6cf72 100644
--- a/04-portfolio/PORTFOLIO_REDESIGN_SPEC.md
+++ b/04-portfolio/PORTFOLIO_REDESIGN_SPEC.md
@@ -1,41 +1,97 @@
 # Personal Portfolio & Domain Redesign Specification
-> **Location:** `engineering-foundations/04-portfolio/`
-> **Updated:** `2026-12-22` | **Status:** BUILD UNBLOCKED — **Gate G2 scrapped 2026-12-22**. B1 promotion remains paused in `DRAFT` and is not a prerequisite. Hosting is S3 + CloudFront per [AWS_PLATFORM_BASELINE.md](../00-control/AWS_PLATFORM_BASELINE.md). Domain still TBD.
-> **Owner:** Sarwan Singh | **Aligned Syllabus:** [B1_HLD_ROADMAP_AND_TOPICS.md](../00-control/B1_HLD_ROADMAP_AND_TOPICS.md)
+
+> **Location:** `engineering-foundations/04-portfolio/`
+> **Updated:** 2026-12-27
+> **Status:** Phase 1 foundation implemented in an isolated, uncommitted worktree. PR #3 is merged. No commit, PR, merge, or `main` change has been made.
+> **Owner:** Sarwan Singh
+> **Hosting:** S3 + CloudFront per `00-control/AWS_PLATFORM_BASELINE.md`; no deployment or domain purchase included.

 ---

-## 1. Why the Legacy Portfolio Is Retired
-- The Nov 6 `engineering-foundations/04-portfolio/index.html` used a heavy dark-neon aesthetic that feels cluttered and generic.
-- Hiring managers for Software/Solution/GenAI Architect roles and consulting clients trust **clean, bright editorial UX** (Linear Light / Vercel / Stripe Docs minimalist style) backed by real, verifiable engineering proofs.
+## 1. Design direction

----
+The latest Stitch HTML/CSS is the visual source of truth. The prior light editorial specification is retired.

-## 2. Hosting & Domain Architecture (`$0/mo` Hosting)
-- **Domain:** Purchase personal domain (`sarwansingh.dev`, `sarwansingh.in`, or `sar1s.dev`) via **Cloudflare Registrar** (~`₹800–₹1,200/year`).
-- **Hosting:** **Cloudflare Pages** or **GitHub Pages** (`$0/month`, global CDN, auto-SSL).
-- **Tech Stack:** Fast static HTML/Tailwind or Next.js/Astro static export, light-first default, crisp typography (`Plus Jakarta Sans` + `Inter` + `JetBrains Mono`), 100 Lighthouse score.
+- **Palette:** graphite `#0B0B0E`, surface `#111216`, surface-bright `#23262F`, text `#F4F1EA`, muted `#A7A49E`, cobalt `#2F54EB`, accent `#6E8EFF`, amber `#F59E0B`, outline `#262932`.
+- **Typography:** Inter for headings/body/UI, JetBrains Mono for labels/indices. Stitch scale: display `72/74/-2.4/700` desktop, `34/38/-1.0/700` mobile; body `14/1.55`.
+- **Layout:** 1280px desktop container, 390px mobile reference; 24–32px desktop / 16–20px mobile gutters; 64–96px section rhythm; 12-column-compatible grids collapse to one column at 900px and 760px.
+- **Components:** shared header/footer, primary CTA, row/index lists, evidence blocks, method lists, dark cards/borders. No gradients, glassmorphism, or dashboard-card grids.
+- **Motion:** restrained hover/transition only; `prefers-reduced-motion` disables smooth scrolling and shortens animations/transitions. The Systems Lab is not interactive.
+- **Accessibility:** visible focus, skip link, 44px minimum targets, labeled mobile menu with Escape-to-close, semantic nav labels, no keyboard traps in the Phase 1 shell.

----
+## 2. Information architecture

-## 3. Site Structure (2 Core Pages + Downloadable Resume)
+Twelve route modules; nine existing route modules plus three new ones:

-### Page 1 — `/` (Personal Architect Profile & Interactive Resume)
-1. **Clean Hero:** Name (`Sarwan Singh`), positioning (*Software Architect · 10+ Years Distributed Backend, AWS & AI Systems*), location (`Delhi NCR / Remote`), **1-Click Download 1-Page A4 PDF Resume**, **LinkedIn**, **GitHub**, **YouTube**, and **Contact Email**.
-2. **Verified Impact Strip:** Concise, real verified credentials — roles, certifications, and education only, with no employer or client names. Zero invented metrics.
-3. **Core Architectural Focus:** Distributed AWS & Node/TS Architecture · Data & Concurrency Modeling · Cloud Security & Zero-Downtime Delivery · Governed GenAI / RAG Systems.
-4. **Career Timeline (BGV-Clean 2016–Present):** Business Context → Architectural Mechanism → Verified Outcome.
-5. **Featured Case Studies & Demos Preview:** Top 3 clickable cards linking directly to `/demos`.
+1. `/` — home
+2. `/about`
+3. `/experience`
+4. `/projects`
+5. `/projects/[slug]` — compatibility detail
+6. `/architecture`
+7. `/writing`
+8. `/resume`
+9. `/contact`
+10. `/systems-lab` — honest architecture-method landing
+11. `/case-studies` — canonical case-study index
+12. `/case-studies/[slug]` — canonical case-study detail

-### Page 2 — `/demos` (100% Original, NDA-Safe Architecture Case Studies & Proofs)
-Aligned to the career-execution track in EngineeringOS (`/architect-track`) and the Phase 0 audit/spec in `docs/phase0/`:
-1. **Original Architecture Case Study Breakdowns (`V1–V10`):**
-   - Each card presents **Business Problem → Quantified FR/NFRs → Minimum Effective C4 L1/L2 & Targeted LLD → 3 ADRs (With Alternates) → Embedded Walkthrough Video → GitHub Repo**.
-2. **Original Working Prototypes (Post-Gate G1/G2):**
-   - Clean TypeScript/AWS IaC reference architecture + original concurrency/locking benchmark + governed RAG/evals proof (with real measured benchmarks—zero fabricated % claims).
+`/projects` and `/projects/[slug]` remain real 200 routes using shared components/thin wrappers. `/case-studies` and `/case-studies/[slug]` use the same content components and data. There is no separate project data source and no duplicated project content.

----
+The Systems Lab is an architecture-method landing page: what it is, what it is not, the seven-step method, publication rules, and links. It has no topology editor, mode selector, fault injection, queue simulation, or performance claims.
+
+## 3. Content and featured records
+
+- Six project records are preserved in `lib/content.ts`.
+- The three currently validated featured records are retained: `concurrent-seat-booking`, `outbox-resilience-observability`, and `governed-rag-llm-gateway`.
+- The three Stitch case-study titles are not forced onto existing projects. The index uses current project titles and the current featured flag; the Stitch study descriptions remain design/illustrative references.
+- All records carry provenance and `evidence: "Design only"`; no implementation evidence, production results, metrics, or experience are invented.
+- Future independent architecture exercises must be labelled as design explorations, not professional project experience.
+
+## 4. Privacy and public artifacts
+
+The following exact public-path artifacts were removed/quarantined from the Phase 1 worktree after a private backup was preserved outside the repository:
+
+- The root/public resume PDFs
+- Four legacy client-named project images (private manifest `C:/Users/sar1s/Documents/MyWork/sarwanlabs-private-backup/2026-12-27/MANIFEST.txt`)
+- The Shiplink case-study markdown
+
+The private backup is outside the repository and is not linked. The `/resume` page no longer links a PDF; it offers a CV on request through the contact page. The contact page keeps GitHub only; domain, email, and LinkedIn links remain disabled until independently verified.
+
+Privacy process:
+
+- Text guard over public paths.
+- PDF text extraction with `pdftotext` when PDFs are present; missing extractor fails CI.
+- Filename scan for confidential/legacy names across public paths.
+- Image metadata review via `file` and a manual image-content/EXIF/screenshot review. Automated image review is not a substitute for human review.
+- CI runs the privacy gate; the old text-only guard remains available.
+- Git history is not rewritten. The public history still contains earlier blobs; that is a separate founder decision.
+
+The private backup path used for this worktree is `C:/Users/sar1s/Documents/MyWork/sarwanlabs-private-backup/2026-12-27/`.
+
+## 5. Assets, links, and verification
+
+- Current app assets: no project imagery is required for Phase 1. Legacy `proj-*` images and Shiplink documentation are not linked and are removed from the public worktree.
+- GitHub `sar1singh` is verified. The current GitHub link is valid.
+- `hello@sarwanlabs.dev`, `sarwanlabs.dev`, and the LinkedIn URL are not verified or published. The Stitch contact placeholders are not wired.
+- `out/resume.pdf` is intentionally absent. The build does not depend on a public PDF.
+- Stitch design assets were inspected as HTML/CSS/JS; no component sticker sheets were available. Visual review remains recommended because the environment could not perform pixel-level image analysis; automated DOM/layout checks pass.
+
+## 6. Phase 1 scope and non-goals
+
+Implemented:
+
+- Documentation reconciliation and this spec.
+- Dark tokens/typography and shared header/footer/responsive navigation.
+- Accessibility/reduced-motion foundation, skip link, focus states, mobile menu.
+- Real `/systems-lab`, `/case-studies`, and `/case-studies/[slug]`; `/projects` and `/projects/[slug]` wrappers/shared components.
+- Navigation/content/privacy tests; static-export CI coverage; privacy gate.
+- PDF/legacy-artifact removal/quarantine from the public worktree.
+
+Not implemented in Phase 1:

-## 4. Strict NDA & Confidentiality Guardrail
-- **PERMANENT BAN:** Never publish internal KB cases, verbatim training material, proprietary client schemas, metrics, or diagrams.
-- Every public portfolio case study and video MUST use **100% original, non-confidential scenarios**.
+- Animations, hero canvas/parallax, interactive lab topology, case-study sequence/fault playback, contact backend.
+- New case-study content, new project records, or Stitch title forcing.
+- PDF replacement/redaction (the PDF is removed/quarantined; a replacement, if any, is a separate decision).
+- Deployment, domain purchase, or serverless functions.
+- Commits, PRs, merges, or `main` changes.
diff --git a/04-portfolio/Sarwan_Singh_Software_Architect_Resume.pdf b/04-portfolio/Sarwan_Singh_Software_Architect_Resume.pdf
deleted file mode 100644
index 0f1ef7d8869d1089623d05c48f98c03a0095f9f6..0000000000000000000000000000000000000000
--- a/04-portfolio/Sarwan_Singh_Software_Architect_Resume.pdf
+++ /dev/null
@@ -1,132 +0,0 @@
-SARWAN SINGH                                             Location: Delhi NCR, India | Phone: +91-7503317063
-                                         Email: sar1singh90@gmail.com | LinkedIn: linkedin.com/in/sar1singh
-Lead Software Engineer — Backend
-Architecture, Cloud Microservices (AWS)
-& Distributed Systems
-
-PROFESSIONAL SUMMARY
-
-  Result-driven Lead Software Engineer and Anthropic Certified Claude Architect (Associate) with 10+ years of
-  experience in backend application architecture, solution design, and full-lifecycle software engineering across
-  global enterprise platforms (EPAM Systems), fintech digital banking (Niyo Solutions), and cloud consulting
-  (MediaAgility).
-
-  Successfully led large-scale application architecture and modernization initiatives, resolving complex cross-
-  system integration and interface challenges with a focus on performance, scalability, and Non-Functional
-  Requirements (FR/NFR).
-
-  Deep hands-on specialization in Node.js, TypeScript, JavaScript (ES6+), REST & Asynchronous Microservices,
-  Event-Driven Workflows, AWS (Lambda, SQS, SNS, EC2, S3), Docker, Kubernetes, Apache Kafka, MySQL, and
-  MongoDB.
-
-  Proven track record leading cross-functional engineering squads (5–10+ engineers), authoring technical solution
-  notes, defining API contracts, managing automated CI/CD pipelines, and applying GenAI & agentic workflows for
-  SDLC efficiency.
-
-TECHNICAL & ARCHITECTURAL SKILLS
-
-Architecture & Design: Application Architecture, Solution Architecture, System Design (HLD/LLD), Microservices,
-Event-Driven Architecture, Asynchronous Messaging, RESTful API Design & Governance, FR/NFR Modeling, SOLID
-Principles, Design Patterns, Application Modernization.
-Backend & Core Engineering: Node.js (Backend Service Development, Asynchronous Workers & Performance
-Optimization), TypeScript, JavaScript (ES6+), REST APIs, Webhook & Cron Pipelines, Linux Shell Scripting.
-
-Cloud, Containers & DevOps: Amazon Web Services (AWS Lambda, SQS, SNS, EC2, S3, CDN & WAF), Docker,
-Kubernetes, Apache Kafka, Bitbucket Pipelines, GitHub Actions / CI/CD, Grafana Alerting & Monitoring (plus prior cloud
-experience on GCP).
-Databases & AI Architecture: MySQL, MongoDB, Relational & NoSQL Data Modeling, Query Optimization, Agentic AI
-Architecture (Claude Certified Architect – Associate), Model Context Protocol (MCP), Multi-Agent Orchestration,
-Applied GenAI for SDLC.
-
-WORK EXPERIENCE
-
-EPAM Systems — Lead Software Engineer                                           July 2023 – Present
-
-Client: Cox Automotive (US) • Project: Digital Retail Platform for Automobiles
-
-Architecture Design & System Integration: Drive architectural design discussions, evaluate service integration
-strategies, and establish REST and asynchronous API contracts across multiple distributed teams building Cox
-Automotive’s Digital Retail ecosystem.
-
-Solution Design & Requirement Engineering: Partner with client stakeholders and product owners to gather business
-requirements, author technical solution notes, define NFRs, and deliver accurate sprint and release estimations.
-
-Backend Platform Engineering & Release Governance: Lead backend service development, code reviews,
-performance optimization, production release execution, and critical alert monitoring across Node.js, TypeScript, and
-
-AWS (Lambda, SQS, SNS, EC2, S3).
-
-Technical Leadership & AI-Augmented SDLC: Mentor engineering team members through complex architectural
-troubleshooting, requirement analysis, SOLID design practices, and applied GenAI workflows for SDLC efficiency.
-Finnew Solutions Pvt. Ltd. (Niyo Solutions) — Team Lead / Senior Software Engineer Jan 2021 – Nov 2022
-
-Product: NiyoMoney & NiyoX Digital Banking & Mutual Fund Wealth Platform • Team Size: 5 Devs, 3 QA, 1 EM
-
-   Fintech Microservices & Database Engineering: Designed, implemented, and optimized backend microservices using
-   Node.js, TypeScript, and ES6+ with MongoDB and MySQL to power goal-based mutual fund investments, SIP
-   creation, redemptions, real-time CAGR/P&L analytics, ITR interest forms, and insurance workflows.
-
-   "Invest the Change" Automated Micro-Investing Engine: Architected an event-driven spare-change investment
-   bucket that automatically aggregated round-up amounts from user banking transactions and auto-invested them into
-   selected mutual funds via AWS SQS/SNS, AWS Lambda, and Kafka.
-
-   NiyoX Banking Integration & Morningstar NAV Pipelines: Led backend API integration surfacing wealth portfolios
-   inside the NiyoX digital bank super-app and engineered automated daily cron jobs fetching live NAV updates from
-   Morningstar.
-
-   CI/CD Automation & Team Management: Configured automated CI/CD pipelines across Docker, Kubernetes,
-   Bitbucket Pipelines, GitHub, AWS (EC2, S3, Lambda), and Grafana, reducing average deployment time while
-   managing and mentoring a pod of 5+ developers and 3 QAs.
-
-MediaAgility Pvt. Ltd. (Acquired by Persistent Systems) — Technical Lead / Delivery  May 2016 – Sep 2020
-Manager
-
-Enterprise Cloud & Digital Transformation Consultancy • Gurugram, Delhi NCR
-
-Progressed from Individual Contributor to Technical Lead & Delivery Manager, leading cross-functional squads (up to
-8 Developers and 2 QAs) to architect and deliver 10+ enterprise backend, payment, IoT, and distributed cloud-
-
-compute solutions across the US, UK, and India.
-
-Owned end-to-end delivery lifecycle including client discovery, backend API architecture, database query
-optimization, sprint planning, code quality governance, and stakeholder demonstrations.
-
-1. ICICI Bank — University Fee & UPI Payment Platform (Delivery Manager & Tech Lead | Dec 2019 – Sep 2020 |
-Team: 8 Devs, 2 QA)
-Architected and delivered a digital fee-payment platform supporting full/partial tuition payments, payment
-scheduling, reminders, and campus merchant transactions integrated with ICICI Bank’s native UPI SDK
-(send/request money). Core Focus: Node.js REST APIs, UPI SDK Integration, Docker, Kubernetes, MySQL.
-
-2. Accanto Systems, UK — Cloud Cluster & Network Topology Platform (Delivery Manager & Tech Lead | Jan 2019
-– Dec 2019 | Team: 3 Devs, 1 QA)
-Led engineering for an interactive cluster-management platform enabling operators to monitor node health and start,
-update, stop, and wire distributed machines and software components across clusters. Core Focus: Node.js REST
-APIs, Distributed Cluster State Management, MySQL.
-
-3. Arrakis, UK — 100K+ Concurrent Task Cloud Compute Engine (Solution Designer & IC | Dec 2018 – Jan 2019)
-Designed an automated cloud compute platform for pharmaceutical chemical analysis capable of handling 100,000+
-concurrent CPU-intensive tasks—dynamically provisioning right-sized cloud VM instances (EC2 / Compute VMs)
-
-based on file size and formula complexity, streaming live task progress, executing automated retries, and auto-
-shutting down idle VMs upon completion. Core Focus: Node.js, Linux Shell Scripting, Cloud VMs, MySQL.
-
-4. Whirlpool, UK & India — ICS Supply Chain & KitchenAid Portals (Delivery Manager & Mentor | Dec 2016 – Dec
-2018 | Team: 4 Devs, 1 QA)
-Delivered multi-phase enterprise platforms for appliance stock/security gate passes, severity-based defect return
-approval workflows, bulk CSV ticketing, KitchenAid doorstep repairman booking, and automated scheduled cron
-jobs using Linux shell commands via EC2 CLI to sync files across remote servers. Core Focus: Node.js, Linux Shell
-Cron Automation, MySQL.
-
-5. Indus Towers IoT Analytics, Google "Internet Saathi", Federated Media (US) & Vizitator (Software Engineer |
-May 2016 – Sep 2017)
-Engineered backend services and reporting APIs for telecom tower IoT analytics (Indus Towers), rural smart-device
-telemetry reporting (Google’s Internet Saathi), multi-organization publisher campaign analytics (Federated Media
-US), and Aadhaar/PAN-verified visitor gate security (Vizitator).
-
-CERTIFICATIONS & EDUCATION
-
-Industry Certifications: Anthropic — Claude Certified Architect (Associate) (Agentic Systems, Multi-Agent
-Orchestration & MCP) • Google (Credly Verified) — Accelerate Development with Antigravity
-Bachelor of Technology (B.Tech) in Information Technology — Dr. A.P.J. Abdul Kalam Technical University 2013
-(AKTU), Lucknow (Aryan Institute of Technology)
-
diff --git a/04-portfolio/assets/proj-arrakis.png b/04-portfolio/assets/proj-arrakis.png
deleted file mode 100644
index 7502862424b52e97d45e1920950b571a70f7e68a..0000000000000000000000000000000000000000
GIT binary patch
literal 0
HcmV?d00001

literal 19822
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
Z&L>NGMa?@|_rh_A!zLES1qX={e*tQyK1Tom

diff --git a/04-portfolio/assets/proj-cox.png b/04-portfolio/assets/proj-cox.png
deleted file mode 100644
index 2b038cdbaf9c84eee191b2e1cb63946941d0aba8..0000000000000000000000000000000000000000
GIT binary patch
literal 0
HcmV?d00001

literal 19198
zcmagF1z1#Xzb-t8A|Q=~qzHl%Lw9$BGz={zAkEMNC<xL@Gn7bocL_*KcXxNg3~`q4
zfA4eNv(Mh&=jAo5S!>O+)|0>czJK=<@=iq-8<PwZ1Oj2p%Sow&K#%-EAQT_;N5Gk3
zlGHE|NTE|+N?g+;<zV5d0pS$t)8hoZOZA){0&yv^$Iqovo-!V)T`g8Z?25H)s}J?u
zZGq1(-U0rfE6mYf{do1c&z0RG==-hc%5`om{wp*vM(a^`RJvn*llK+D^+vO|dpFxC
zwFL0AAJ*k{2KIyw1i*3P2jKbsIl&+_;5^DBQs4_3x(RTB?4>^n2=u}Kp9^7lDM62c
z_Z%Na{r|r4pAz`6G5!{`je-jN284nI0*RqMW&=va#`^_)a*2Wd?E>-Pm%l}yJ5v4Y
z4z|bG|L1nyz?Oht2eW!(HFiLOn59OY1OjDn-<Tdl5D1U@R?}vc&T@pbS&f|}*?A8r
znR~{KLWesG&K&dt%?lOI2m9U#0=*oRpXYk<hi%x!cHgebcIvyA|Mn9Qs5fMVv^VWZ
z#5r(`L2&WVk$HO?y+8JC_zE~7k3T`D5lhDFpI?eAXAA;;V^$-2F`t*ZEQ4i|#R>w+
zmE_3`niya_`&-WlqF>whk3jxeVK#qM*syilfj0fVy@U5Tz9_-3juv0Bj*<rCzb=06
zYpoB1VujszVPK&)-@jt5G89a<6uHsUtAD+q1;T6o{P`nSA)gq6M=5|av4N|*P-jFc
ziw#5Z{9DV*;^P_Or*g*m)&h^qzOJx7m*e$m-+671|H{cLR0B11jjm`abx!B5-0ruc
zsZm^mVBu~Qny3x>8Dj}Dr9hN}{#LT((LIm2%a5XY0<#g2aa3<HUj_55-z%jhNWyq>
zOEoy37iMetN+^q!i~721OrprkVW8|q{m**_BjM$Sic9F$<s(EJ)WUA}kQwC;I1|4o
zvc-gK`&@3mfxu3(nuC6WH@K;ZAI5Per^||JYO0e9+2m{GE}n+=9jUJ!89mU_fQyd4
z)!TOvqutamHI-F<kts~)F?zT@y!ceCQD=bD%4I7!m4D{$RG-39h_<<5dE9W{6~A=n
zv-xQXW61U?It?vD(e9%6e91*-&LC2`w%U3Ep2AmmZnruHpR>!K@tTOA3;gyiIH4qU
zNoL|^YU!|_>5V9CA9k3o75ELp)U-dPIKks|Gake~Hu>eL;S?v^6mP|JU6X^UIGD!#
zbe@tY6-hnI?cH{oc^fxGVT4cUsp`0Qve)G&Z!_v*gOSjGlXAA>bgX=&?>8~Q*S=5Y
z|D04r!D5=X@ANd>+vrPf6l~MkR_~R`Myu-XZcTJXn&Fv-<!WJcT&s<)Zr>L)q9Y_r
za{p^v9&4Y$6^iLp4ZB8KnL;dzf~;cNnDp*DWK_y;o$O%MoyA7|>+Z#eqL~GG(~VLx
z18@@ej-;D5zjaAs1l}(8KI*f>oym)$<urT4A<V-aUu98UHnaeC*ox6sOH8xFZM{?d
zUZ=*MUWGFUM^XLKgN4Q1*7%aBJ<`*0aqG{FA`V%y+v$}^T=HE;;h5ZOiwj@L&2n95
zUhsYqyrrq$)9~rWmIXVhQu5%%AIqgmr~SSsm#XbT=rqYX=f?HFMDA}gA+?Id#_iyW
z8W#&TkIKih`uyxkajg-7-x?SVTnI5(JMt5LOD&qQB_0%~c%<{^C^h0l=F1PcREXk9
zv<H-w8kn>?e}Xmd^y{3xUJ;*~0z-Yz7%PAwqFn=f%p2)%i2Ci(CC+K(W}%_e&{93W
z_c&kNA}r1Zj9<n<Bc&DRbpGzJ2W5x$X;!yPrT3Labc`8u%FW1#UPf_#k%p@D*`;%L
zlut>`0@#qqa!|vYScAjj94S0knWQ9R$i2T)5S!d#%Jx-5^~o!Fsg$_Hz=<qofrdnV
zH{45?D6D1;gV+ZSo;L#R-Lr#QOL>yZca;u=KTppp>>G~EIV=pG4uDxKmYVN_i&8$%
z9e+t}#0|r2Me@)T*jQs?_E8oYriok*_77~2Tl`AU&M7%iAIiyX(o`GcvbIu1FW;FL
z73MbTA(><pXb-MMPBwvfcn-4ivJ_bGGe)CVN!U>W@$3xE+9GI8ra)Q#)e%BR`qm$u
zK5_~22Ct1PW^59mFmWbHsfFlio;&C$Xvfpgc92^zvNAC1b?rZ~>BjXNMBb(kf@q|c
zzVT+klRMsmH)UkY18&1?iqoPAGF^0Teg#X<=xu<TiR3whK=$f(b5Qy~x-QX@hT%Mx
zqpF?ptgZ2=8NH)W%(HWB7IYe*_tlp~_7-goJoWOsC+;Q`Dr@%oqvOKDFg$LUr+c!@
zo<(RIYra64dmZ?@)k9NTdo<t0FTThiI1=ncG(-RAnQdI$_xQBa(fNX>0c}-fZaIkG
z;~F?BwC)t4^G<KnHRj586@wxSTkLDot-XWc*%Jr?J^n8^Ji_$`hsl8qpUGu^m7vId
ziaPQPXh_}Ph)_1ynn;AhIk*$hb@im<dQHAbFV*sSXHTqJu;?;(1t7m*q227&m6W=h
z9<_w#zqRna!nC#L-B)umMX@^fh%;=popWE=@G7QACE8dgjp_)crLG)cS+9b^kMN#9
zs*~^SI}wRB81!r5?_={cCa>3u>~*ZCzzM$6Z!=*_<X{FTbeM4HG0)g!&$v<QLey^s
zL{>K{U!nzwU!3KUXlod0LtHZa4+tctJD;2keJ(yQU@1yjUneq4zs9_2ZvbY8hPpN{
zM|sWmc1ry1D<<0FSr6yU+~@awp$axCC4_OY6G*HSt;#$&tCJ&Hy=iG{+NYZ@Yql{2
z>5~(D7l**|Q@5o>x~#+H@Ew86r2m}QQN(X^+yGdAnubzBXqS{pPX^DlO<PeEP=nsU
z1~-ay;q0dCjlnI_CH4xurNsM!S+M(t#Y7B7ty(0wc|X`e^u~(>US)CDAU!s5u=MG$
z!0S@Yyt2MrRq<8F3>KQx;e?N18~QT+g$T<hUNrrYfOSR1khO?KQmxCE`c>mv>e{Nl
z<cjD!BUTc&9hbiDQT;t-K%W|2XffKra}FB&`rdxLq5ZqoHXW52&NFuTiJYRD5Hb0&
zuM@@98{kxzk)h0G3&Hk_f9A}L*&&j3R8K{$&>z|%(mJl5jpw8z1=V`ZYeQIQ58L10
zX<+_cNQ}mzLqY80_}dL+xr={S4GW9;g}F+GaF46CRV?}#y5_gV^-{n348U(0S1V@b
zgIk*H!G1jP;aGa-%?P5a+rvRjRoa>4DNB`<f<AJ1$!Z7k6t&T1vgA+J=NiieNR|2Q
zbYFizCwO5JxkIu@go^*`z4-A>3sjit+GnXDjYw#y{=`yT6yxmAppyFzZ|7`H)aTC?
z7P*T+K#~2jG;sZGebgcJySyxsRs=qwPF!5vwHJk!#*`a*4cnSz^iXl@PufFh+0IPM
zDk)>O1_>{HjOS&KLIEo&k+05DUO-NbskqVQ-0wVKGH_R8SGh(Eur!K#Bg!VJ91Z6-
zN{@wRTdQL2<|pX|Mz_L@bPL0A<&VY)_ZzTF1nvzI+CR^~Tsr&mq#o#x7*-vfwedz<
zkh+-o_lzlcc3w}SkfD}Qn$wny_`qwNNX)~j3juenyqo7*=wY4P8-082A~1CcmKP!l
zUpn6#G$*n$^?!>oi;a&S<xq$6l`er^=ca`!C}2f|(i~QeSHPhzhuJ;m(MvVv8k|j!
zZbOykdUvadOV6C(SQ;Pc#h)qYwapml^kEKeHmKLA4T--eA)%NR-rA^K2Ey_~L%;iW
zB6TRHXhQsR>RC=+8t})<=m1fNi+7spf=yONUJCPNPW>B1u`v6GffYv|d+Jq3zK(8i
z!p(zNRdI(HI3XF2MCOk4;a06vVo|IRIbu8-v(|#V`P053OK22mB-~g(**9Koc#rvd
zzr8LI1WwSf`&P3^GWnW*HLa+~$4kLrGj|;R)D?-FY7E`bPjIulE>~TB*izHcno_)e
z%oVx(cZ~J*{ekLps~Fl$WGA;zV$V=7CQKQ$Q=1jsXzFv$j3qz}>+-io^-qS6>hVoG
zo9ZJ3IMx^n@9RZ#i^9F{oLgWdUyONeZ_ljkC&rRaPx;2S@={yIZQ9&-abaPDX+4?o
zSLAuF3xyZZ(#g#3!n$+qb!U0k=gD5X@{f-`{Z{HEfNFD`>t7Ihz8)A5gbfUkI=*HG
zu?I7mjyxh+{jpbqH9kPPy5@PNn04zGC}HGXK}J(5Jd<~~0N_jm8uTox(FE}QN@UM+
z=@rq{>*r1e?+N0+t~e0>g_bB%Pf(b>uAe;_#Z0%Gg<TkKBn$dE+5EB;xGE}NIeHG_
zBEXVTltuh}iUoS<`I|+K?sMxkH<=fJ@1w~W5@TLxj3|l&Fkg<bJc9V!_}Di9o&UyF
zkp!UeH=qCD2mcU_GRMaN?f7BzDoXME-#N#BPzhY%q8KUPzy6$>qLcj(4CUX52XOaa
z{vmc+F6HNG4Lo<JgUHE~5AA=VA-OaF(?LhgrMa7$ujgEBfnBc4zuOvgi?}O*)HkO0
z^eGJXDWnNNU*YR;U+KImSn!Z)L27GL4yN2}UF;<m6|FBXd%t>12+B(4!x2|a75I)=
zle_ExqoknVMMb>nzCA3$%d10wCJMd3oU6C7Dd_47B4mif_a(&kj?24z!^FhT%?*Cj
zW7QuI_3|o)|9E6v*(xK0)_PaNFLZ0_<>mA7<92UMumH5eUX1ej^XJjgX=h6ssHia0
z#Vh2M1B-r*uDpEytU#^3VUew5dn_#^KAzafXbKJ2&2~hhnZ55RDF64mwrhbjQniW{
zE2y9#G%0DP&M9+#L3O^#Q(RUy`C<PPs^7+@uZn^Kzx!eIvBe~!AWhi&<NURv<FT-v
z9gEtL6jVV$fl{E#xX$siBRGvaQ_ep~tHQKc3VmeC;a~#_yWF?V$)U%@#4Og|!zSmM
z9y_x^mB9gCLPJX{gNl<hoZU<Y{j6nf1`4UP{8D=by|-<R&FjM-z81Z!iVeLy+hX0@
zt34XYG!EcJ0limT*Lxc&Y|`@M2Oc&yt>Hoq4o<WCfxtTmL<R^hnaPbv3_U&K>cNvW
zD<!3(gZ-3Ow3&gd^^-b=_0Dc5t2e~Nn^<T8T$@xcNOhIcTYh9^#p3<U&gOSm#9C4O
zp!=G9Qh}(s7o(v;An=>$gV1{u6LyD1f&$h?leQvO#$Y@S)AkP%az;iX$%Yc>F9a{i
z+ltLCC#`2H()lTHCOQr390wEZ)igK8=dLFwDf6CM4c3tm5pmb~fIevd7Vv+Yoox{k
zQd(=jz-=}7-X^5juKQ#y`Tcg?_vggKiwzr25BI3MvXYXhuS(X}*Yln(E?zx*_AKDD
zL>_fMo|c+gMv&*#{tSH`g`HjTVzVJS&G+xB>7r4zfv(%bi+u$gwKhNufvx_Y(XSQC
zr}n;dwV4KgEucUF3d?`m+1dGul>(F%_xLf}Qn5Z2E;X8ZlxzeUy$O$UGLMXG<Zarw
z<MTV@?;kJIfnM=NoCiUQp|;KN(%DKYeQoWE@Nle))4IB^z~ENP3?h^WkHDTPeV7?L
z+dbP_p%!V1jKE%~b!e39%Dd@)wzfui{Y*<!Q@hlNit2tDDE9a7?X#^Ypr?PPA>ax;
z9)lwnd$mCP#Gpy$DTcZo`d%NSNXY5w&4dtIVbI*%+>BQO^Wt;=3r<VAuuk%-<KyGg
z^Ya|yNJ_zqMNB&SmJF)A!a|tZKx-96o1L!Cn!`ea2ouxHaM|h0_B&*4WkqxX>sACI
zp2Tw^q6Dy^$HV<WY%Iyq5`&EN6KcM)vGMV&$t#P|tn#7sU~g~Z(gq*Ix%}DY02bz{
z=M{LRGpw7O_x=?FgP_m#viFsJPIj};$?D1douH;BnMfWEh^v62C+@kC(UsSQGku`z
z?s$0#R7qL6sj0;FLsgdV{&0pc5ji&J$LZzQio~aW9~U4FvsLmcDhq}NXk2xTnK?NE
zW?iv|3ylO46_qZLRKn6MQ{&@xE?X7#^)D_mQw+jTP!X3qV=nvC`6wuD$_DZZuIH7n
z6@3wRSB8{=kcB4CPk5(@i@A+{KhImf=vjQmn8jvq*1D9FHP5vn3k!>>k_B~bZAh~h
zKaKhMHa<De$1Ue4%H$uWN?0zI59ZcOXTE#&<9m|Z*xD{Od6vVFZnv+2MMfh>iIm&s
zdcC)jS_G@0!MQs!zS2_Jf+LBazg{bW)wo5<xRv`tS4YPRm{P)Cu9da5+3{}}8C8H~
zuGif6YC#n{j|MaxHiO<BM}BgNV{Ltu_ml;ar<05`P;1sL!w3rqkOU@YQBecp=H?mL
z4VXXNT;X|x6g0ove^v$sjZ75sV$eK!@+26S`e@3bE+hnsyu1WjIzN2Ny{+|YOpKYf
z_UT;h&}8XD5*`8Rb<cp^Iv{N2S-Bs~N@O3k1q4S#upqCfPi|b&Qd0Iy4E5m^(ONTe
zb1LZ~^)?zLz`y6u)uV2V1AhK||M>ZPQ&W30Gimgbv$LU|9$<~ecoz1<(&J)#q_{+<
z`s2*|$)bG8AgnB3AsE7^!%e)$`EjkOVMMFfg%>t<W^62%jptH}Bv1vngH_ndT&)8`
zT+97^TdH7VB7Am#zCH@>=YD-m-PhNrRV!jWIt>vWa&|t2A+YS179(xgcPVEYpb6#W
z8*uLAyw_`85jip>pda5u_?VIiCQTn6sNtid95xVTZaAE*q@+2oTQUANHa7P3Z~^&R
zQJc#n45+$Zwar2dgDNopm6er^T74B+YRj#A^7*u~b6fQr-89~>+U|D8v*=@y^L)jN
zhQn*@7bcsUZohtIFfwZ5RG6#gEEcezF^{7VnjQca>8X;`u+UIng!RB=absv$7z+!_
z;e0)p7ncJLCwEMJU0q@*Q`=Z6It>Y{Q6`l^gXWFNe4WEC0v?@6+H5;T%oy*Bv}>)c
zJxZ8-2<yYQ`#Z$2DSDEh4Qx1*u-=~xBxmjKr%(!Bsyo!y)NJ~rzzR!-OxSW%QVUC$
zeA@#b{`3e!cjw1)%hN?HfH)foIo;9dN)z^5-`JoQaE;xC_xDwtpSzO3lL!4s2!uIp
zZoN}buqkFbmc8ZR;JERV92*@yJ3AwH%lk9@&Tjxt1T-8MH+KQpLDyPboF-F78Peo&
zKU>YDUpv|8yz#NrC}4DSG(W?ckq!&%oRfpmb}+ZJv|BWEW;!kl7~52Q$K>2|K7%Qp
zX=x%v!7IY02K-|U)r;wVhg$0Da5htBn)N7AoUN^`DJ`6s-gQ+E5$E+QT3O#x#QyP$
zq;`?6qVi5bPEipvEiETA^Xl=+T3cHN_98w_KhQd-RtkQ%*KfJ2EByX!I0H*MC-(++
zP_3;M1bWA51)i^8lSY?UxgUC(yi_~*=MUl`T64FMA-JP=a4=(#w%gPMBu{6GBINp}
zG)fNL^Z4bDNg@Cf<URe!lid2P&7`MKdvNpaRY3tG6_rk2fFretkIx0;cf8g8`BcVA
zaqnMyjYkXK!!z~X=_111T#&=X=D6MS<1O+j1+hEw%;<47c^f)W28IL$V~L*rgwh~j
zT5fG+6ckkWJ>b~%w!r)_-*k6o2m6Ob088@4(UBMOa-raF;0nSfpIV0V{-F3?OY<N-
z5$V|9a~$mG!H{tRgrg~l$^h#6XWS%I|Ht36Xtwn#bJT+g`uqEFDFw9m1a4=<iXl5T
z*4FA##l<We8+*9Rr>A}FcD}^Gq8Nk71eR-0MaAHij&6-gzt+Xs>g0Ui@Z{ve<YZgv
zDTXht&*1PbGBO#hhm#>an+k=~*0!Ghel5G^snR7XA&*2aprvz_lXY};J>_(Noij=F
z{FLr5I2^fJDkbm*yP6SJVB7Ne8X7eh2vz*Z%v4U5Q?}rL_)};#WTa`>T2yqp%>m+~
zCcyhuQBmY}pv3E7)aYWhQ4|B+t2xC@)jm7jV6yqGDkEcgb;vS13$dH4nW?lYWF!9>
z^qHwk`l&`{TVG$C4j52GwAIyZmRc5~M12{eQ@!qm1{dxyFFXL`=j>cjYTOzT=_`Xi
zGG<%tuyn~|7Y@t-V73~TuOgk+WVm6k(}lyl0o=e%d^cr`#KOJ+dLBT9i}fyq4_xGE
z0p-4THk6chP$;*pZ9n|Wo40SV$+h{BA$~X~4}LyU!j3L`I!Ag+5z0M0MKjk>&#OaW
zZn+L~4qS?9YjgAA3X3pqTWwNua`m-87b;kfLHP`mC`!sdZ;n@>AM%!Jmj;2j@cMN&
zlg>S2D_wTi3nREguh|QgTZtD4d<m?y)S{OTQ-ey0pBm?CnMx<hJkMss!)r5TuyN5n
zqztD&jOVSqealKE+`!r%0JPCTj#m<Z7{@n~;+ggCZ(OLL+-p5Ozub?Ez62qPA=Tm3
zxXOCH6%`d<p0(!Y+=Nr`pYM#x?(CfS`ck=UDp{55Qc*4P+RxJjVv&uDg2Af;$<yh+
z1xgzQK{%9h%2&#YiluI@oa`sq+y*qPtiVf}NHEdNm07Mmd*jj@O*D=_e}89~`SUX&
zVW!`;DL!;{=1)@GlsKyYrqUx7$yMiiAPB0aN&THKi;Fis-w8iYwZf2xff$^$uhPn9
zUVD1pEH1W428FLYE%Rr3V!zaKHJo9#vvYLKl$(>IoWgh38<Q(7Ee*`U+q)~tTNlw5
zBM1bs<fns^^*6NY=r9N%^h%9TRnvqLqNBATkjonvBOjl3V4TBX)T8RX!MFh_DF|vo
zHv#q&?qoxCUERdQYs7fIO8{B~oWo+UNN=gc;Kug->fWgOB6IHa^h0>QdRG*+mhDvn
z5G&<=8Eog!nUha`^l7uW+~sz>I$Sbt^3XFd_+yy>z^WVM(Ha<xnkE!tpK=HCmwCNf
zWWK#~3dVZ_AwKX-Nc<X_f9A`r{HLeqC1a>NO;~%o1TAepWXKqxad~levWu>RbqS_f
zH(26feOdBx8m4!50pDAIlnV~sJ{O&-&)EQ*tZXm<?3=wVAR3h$0O#<%{^U*)e0qA?
z?2S8WC<xHAx7a4q(qHObtp21T)0r^i;^SG2?-e~fHZE>~tJ|G6f0%g3Xz4d^n!SAi
zC<Mglil!!JZf;?=;}M{tj9Yx9-6sIP_ufg`Anp03zuEh=2y))kLkRHeZ<`{2b2MV}
zWn>qJpMVpipP6P?b-w~B9e=M7Au#*DXPf?;<kY{?USb_WAO0I^`VW2mCr|eBMJ+8C
zuS<3#Cg`Qt2}X<ZSkX24Xwh%pi7kab)I>zJynNV?##f+W-PYv@#8&jIl)8e)n%yJ#
z%9a9R2$hG|Mf&`a9Q!WG{QRG4_IvGDUdhE-p-1`=cpU?qLO{w%jPrXmG0iE>dl$~B
ztXM}^pXAD{P+WgLY8c)aNCxqUi|OZp2_sBei%hPHj(yO?>2ID&jFYYaO9t^d%e;&a
z4alzfj}tb6WUfel%peddYz?h1#ZyhnpP2v`HvKy{LXWKFK%jQXE0W!V$9@BP^8Y;}
z|MzPDlOFt3w-k9C#;5D8b;mB`27*BWKK*Ta4xfk5s}L-Og$nY2^OX;*HwtgjN|#1M
z6)SGI*q^9xjPdG^@BH#5ZK~vVr_|KkyJj@3@d;bl$?tMB-ksYGrYfkumf`Br!Ni!I
z|JFo5e$;33wNwr}2X?2yrqZ_$dsk#xZ2nJjS^X%@*+80RlWi3bW%z0<8AjfvJLE5z
z-ZDKKld8d4I6XUU$zgw3td7Csa9%aHMGhi)O8STTIqe*1Hjf6Uj=1IYLC<1ZZn?j=
zf!@W%N8-?Av5B@;Wv$z_1A(H+qMy4O>Q-v3udZI<I?%BHC%n)~B_ffnw=6;)SODs2
z{Td@k^9xE!3QAfwYlQ`;Za<nXl;_TgNx#kxBpGrrZul@>bMTx0jKD}}YJ3FHM<abH
zN;0x7K8#)(+JquU{1g-wAJ_VM+mh$D+?iW!G}#-3MTGxoDDEvKtk&N#6!p`Vm+!52
z@T(?f5rKIeLDwJ<b@f~@PDht&lQUvHY&%zj1Z*<_d8n-}#Gp|rfi+(2cdj@pPIr<)
zW}osnJb&lA+Rw*AY3TXnOBu+|kGd4npK`M>THtNiZn+jfN09i$u(4CI6*~kAD+G%|
z(ARZhW9rBtC;qAEWvlPj>25U>Hy3w-$i{4`>cHsu_yjRC-2MJEDLCp7`2>;D>|t|W
z=kQfC6SB5mZ>D6qVfE+N@Jl+5<FtnbRz|Dw#P2lUKLtnKy<SI<!O5oVjT;V~q!slG
z7vuEz_KFQ#5jk5E{_k4n7I`O2w(d?4UdEbFf2iG7>bf~OMTx+ySnodV28du_e>W}v
z!%`eRo0wOSFN}@5w^$e@FL>7B?S5C|28B3}o-AE$ZEUtEDlgoQaj;M>tgJC0yqAQX
zj@=dY8%w}o&GPK*Y=--3V{Prt<$Z$vEpm^g?&<NO)NG69i?=MM)H9XI1K>kWM>ap2
zfL@_Gn4+iN%vX#Uqh^m9zq6o<(a{smtsbT~<B+dT`ePyiK~kbP4^~HDv;aMa8|Twg
z*~>$PuihiTXtm#)td7@%mVR$}_4^~v!V;@tdaro{_P&m`whX!x`E+Rs6tYuIc0W*d
z&}wJOM*2vBlZ}h-!1sOEzBRqw8~|OI7~jI-)dwr%hK`gCg8YYfu&K||XJ6@T9ZW@>
z`mS^4S6g)yOOGmc3Tz7e?pz#uj@twp1b|QpfxriwQ{Z(tVx>jl;k4fF!Z3=G!YQxS
z6wlNKzTZ+Zv2pQkWjo^;F?JZqcdroErlu%IVax0JsT2*-5BE8>wH5SOUB?(Pn-AB7
z0d2$f*|IFE3QBK!hK2@v-mtL9dz}dg^Cw+-YUq^KiZ~c`k`NJ_`&|E+{Q1Ps)IiDA
zNli`P#iiXu>dO}*5~9w|t~YO)_Q+pMK;-5^9SBrAI?m2c35>fY^zYB|@>YNT)EP?0
zmpI45YHcFQsK*iKC1@P10cz6rDeB`#LCBnL?Wpa={Q|OpsmQ3D=gmux`QPke@yu1_
z2h)&ND8vR*EX__DUM$G7ySr;{VR^6seaS_qq@q39HJM|^VA}?Dblw?R=w;`B`$die
zoFM4lw*T~sIww1ucYwIEvZD2cfOaA`WrN$u#KekoJtzH;ijs%jeAkEhKz3z=r#}pV
zl8T>gr3ZacLAsU48E)l9br?&DR&RgM(A2yJS`Q<ca^Jf(@5c{C++5Q&`kuZ%5geS=
zdq2h^tgx%Av*k;cnWUs~f&y}780s1UI5(x^K|s5h6H?d*t)DMg+UZwN%zt#v^lm6V
zA<m`1r(>;EN?SYr>Z2!rX%Gj;Mf}jp@uay{Q$bZ#tf;wGwUUi{OPO_s@1Ic5iB}H{
zGiW%QsbUnQcoc{?;cX`8)Wfx#0v~yho7HpUW((R)wDQ#z)ko&`rYh(+789i+Mpq(R
zzJonI=gnKSepg51n4%@OEA105xYP@+(5u-|i?Dp-MA%dJs29AUcpSc?)8Bf;P$f~7
zl_Ri|{VtB{J*Tb)<0;9jtGF;|{O-<V<;-7l!-YTo{s!DP<XwwS1F+txSC8zym+}g4
zHMXLHrO<ql3y%tL{BD~?={Ov>k7+Jy!lAN-%5#&ooV<h;ubYKo0C~|a)>Ausi>(}y
zK2=obh8zu8_O@b8qu{sUd#GLbHEi<GCftIu$S_1XHZoCyD1gjm%wmqSKhn}7qL1OX
zx-TlM1)s<yHkVxO8}duY^%f?owVSXZF5NB4bwe;pYwZ@_nlRl)BQM>7I`BK4Uawi*
zV}xL(uzL$!6r3dt1xlgeQ1e&WP<j|rYsDQUu-5x@2)`UZnq088Q<@#G#%Lo#`(6p%
zww&qJHWC+?R*t}nzS*JW#$;h)$jw<?we}z-f_$fmIy7jJLjSI#Nf-E>=sB=Rm77~E
z(bK;>%iAD&{*ki5TAM=6o-V|R6`h91kmC7sB9<b%QxQKERps7+LHfXL@)!99g=e{1
zx!K18^V)81HoGi;m<7g@Q#Z9IF+)Qq-BSDe`=SX6ZCEOIjbbb#m}dR9QFIs>7^ZR^
zSiuQ<4=-PevX(md>C}F@Q%&d7x8nxF6MklpTGW`v-u|MV>oSaXa9{vNfG>>>RDWHR
z+jG9^ci@ygDl%UuT-kc>gK7!~jqu&w>#P0=%<td7^B+%%XjImWN5PPdHa6Da#O612
zeB*<QlYO(heVw*A3l!)yEZh*X7vwh9w!k!$6{i`;^BOp1O=+xi>tMZ`N8H~aX|R>C
zk%Mm1U!<>Khf~O%{(*sm4`#60J1IHG?cTNA{8WPFpGXTr4Z>i1!yqj3b1uf9Rs(VI
zm2^VC+R0Li3QlfL!)nVf(G{chV~5Vp&VCfLQwmX6$xDmvO%WmN4_eH`g_CZ1wtE3V
zI4PWd#230iY=J;z17$@*!Ye9kQ+Ztacr#^FM7>weLn?s~aA9w8(?<=lsfvw@xi~#O
zG_fA(=so#85(7xV!0KBzvyT+<#l$?ljRRygTuR{&HkJx^dBvH<KYtob(LdH9l`6^0
zD|<M`r)5yFteh$Tj*oljg(nfc)O4Sctf38wzun}f$pWy5+XBT4tgim)#IMUQ7j@2%
zS7=dGjW&CcskXkC7j<Kuy}gqebI9{59j77r{w}YCXd?zMgZlC2T3a2fgsUBEl1R$8
zEN|s~&k%a!F@p=K=Ml5Oz<N_ya2gbwE>q3U{Wk<wr^3X2TPi{o#EqzK9*#Yf84GNd
zijDfg;Fc9%@X^^;Q&SV%LVM1Z0*#pHu_JU)I8{?qGp$o(=sFhv`Eg!VRaI(zlKdQx
zgHh{7X(e=v{(eocR%og9;hhe$uU89eKlWXKTs7&qd!nA82BAhwn<Sds-r~ey%NQ_D
zmRJ!^Hw6}ET@ekAhog&zNbgHGc5d5bcyxnD+Z6@Q)_A>Hjaw?9#!x*81{(-1^);Xd
zv~91Nq#rYm6s1}-=#y)4FCHm5E@w9MUA1^Sj6{DazPKnVVqqy}Nm9y*nri;}bJa@}
z{I)kgGbqC4aEHt7c3Twpfr|WWfBb~=)4e!!As61U@^Pl@;5x}Ko>{-iXGh`wbg`rv
zvbVRfwZ)p&dVY|c^`bI&Fi{vb8jG=|(kNJe{vms+pzMd^$n9&OWZTJy`MGM6ivp@a
zV9E#o`BMa`Eh!$@6VA=fp`1p_I-1B?Z@gP<h3X>?DozNyRT4RjG&IZ>+xc+}8=2v)
zStZ5C#@kNF!*W^%T_Fy|c$S))a&;{&Cs${>K%wIc);DkR$bNyFQ<Mjk!otF)iXbG!
z1V-xZ$xrpC$QkR}UpljznHhE6Bb&dyAD`4zR$e%pCEAru*XQ-IKS7JRHj)yB;orr2
zQS7^mP9H5fl!UOZ@jO(8d-<H2Y`oD?fB(qORBLJ|z1jEv;{ZtmH8OWoLPE~GC$k4{
zk@cdrZr;{PRfj3Qe`UVjXJoDKH2{uIDz|=jb~*B;K>8p2%G)0J`Ri&p3J<uyhCWtp
zM~sez1{(M+oA54zBC9Rr%$M&#th@f9bHDB<w3%4m!cwm-AJRl??B~Hhs;WW<%j0X}
z<@FbTWo9<JP;dE#jZTh;xbKYL2Y5HQxx8U!E=qjyn;f&SYq-asEU_6tl*&VeERa+B
zcOUjXw0hkza&q?fOy|WEM+D^rA!ovx)VLc}h$)$Ygh7Wy`yOL!Rn>W4wr$`yUsObc
z7FO9(lM#Q)AOkI}WJG3=6xyL+U2<zm$I7)R`nCPal_=P7WO97Hws|fh+%_Fc!t(`*
z-{rX{6biln%1aYSrt3?Ee0A8_zq<OKn$@@<4oH{)Dj)_8`$#!!S~oCao+6%3&EY`p
z5M9;Dz)1ueLeR~j@zAMraIt0<^Y!c3xvFWD{2u2anGE@652+vRb{9gC^<jX7U0+|H
zl%yBc@hVZtQb#uUkO;+Ri@5ZeR@^5V2lw}8X-^PO)pnRnWOs|%xN1UNHkDI2d4>4c
zenQ6OaV)eZEcSTso9=jb1M>tEJpG8pgfgDqQUd^Q+<4Sx9_<o|9HPCY)+yE9^Bz)7
zyu`-98R+lV(bAe}a5;0Ba~F+*ja00bvRIr?JIp3l@w=SPkI;4}fRQD;&+<jGoyckR
z_-Deg7N1A0XT_%b>Lx{}^sP8v7k&}JBo}gBUbiMxR8VL-Li|Y)T<Dq%>UbL!8T$6k
zn?wOKXTuHSdRM!yB5Rm|_s;filjj`|PY~}@by6kzvFwDgJoY75sO#4VPdCKxnRU8F
zb_SGte%GQXTh_+Ghb|0mtKxucX+f9D^{nT+imKX{0G$C+BRCG*ixn_^jhH{-MFo|^
zPpTw~D=I6t26atFGVa3p$Goq0`29xa3ut>)z`{j>5YNSWB=`>YtK;SFyApVVjiLUE
z`{%H*(CaTAo?h-ySI6zm;m)@EwcseA0}3Wq3<VqzX>oBDKu09zvcnLU0JLK<k$tR5
z3jcNEhok5vNV2|hp!ZP7W~;qtDmfOj55kF}e7W8$E#c;eyl@BPbr$9~6w~f+CXCr@
z*+ij-i7lU6vbBP@hCI$*w#fPV-cLr%@!IJ-jMfaK2Qvj{6=d(n?!@FMrEA)yId<h@
z8Aa90*81bM?!;JHn41G((x}cW((CfHv#_z|C?Ea$Tbrb(S-;wMRiNQtQH#Fd_=p$W
zQ4i~obiCo8;dd8q4vrvI2ZS8B^v;JP1G@|-@=Q^jgQ>|89M9(sAMT@jx>W<MAM+$P
zL&qWm{HT{zD>2V;RlJfv&UbBBAu;Z4tW-`e57pkusi~DWG$85~o1Dt_nHOX66dc7I
ziw{gD2hXosFE=(f2jQ3Ll{N9VWgesB7!&YVRU;$c&6FL^Elrh-SAjma$KPi&8z7DJ
zqD#R{+N?(hvx?Hv8vp{}ZY6w-c$$-wMMg?SaqYrdZ9aH@13mb<jEU+WYpQ^t_+T2X
zb=|g$LS)GP5R7s=(tcfcomDH}q;mXYH*;9xwDG~@vdZ%c=EKQZ31CMK&dM|y>7)4?
zL4N*?_8Y~h4%+FDZrhn<X2DT9u!##M-j0q}c{TuI1jB3ThDF~1GWCFEE9~rYC#H{S
zGDrk-%aIR&2rC&;`61Fu^f8_9pFBN58-5(Citf3+H6+-ZQS|35vW%qrot74ij7ZpS
z_0JK>-5Ya+I?(?0o)Nr~$?cYvB&@o-p51$6-Kx^kohMEw<dgOS?z5?wtwjCWubULi
zD`#+hsMADlj?Qa=v<hVIQ~%wS560%hP~);=9YEDzq;mk30S2?fLS3bu#s;00!h4DL
z@5CHc+;A>(JUl)81RdmoCN|X1*D@71{o(g6jJV0#o~l;Zw&b0rX48j7f}_T(3XaN9
z%&=GOv`ekt#{a?{pzYVEfIj!ZozRn|Sm4-8MU5Ss|I);M6CSM%qbM~3?74N1EQ&QJ
zG~EvuEvIHC`^T&nSjoRuk#d>;YEZU)_6*a|&|@iEY?XA^JyLaf0OJGbA2~^F3Oy^h
zJVUZW#IT048($)=`TB~B`1`l$IehiEVMvr`)@PU4ck>=Dr9gftiZXwZGv0togg2il
z0I^82i!KcMmGJ8TeJ^OR<d~0QFnP-1^0r2F$4*!yk4|xMt7-WM-aS+WFo49HtG0g*
z(yO$gq}j_Vy+FI7R&gf+fdV_DL-9WVq7l}@N1w-~cw`H|UX(_tj5~$=^@M+wKG!x>
z_A%3SrMp(p1vI?qXMZi_tD|>z$B1Y-g@2h!KA69X{J;DopQfKU`g|_U@U?2NMFA1G
zQ7V8!Xx;w)aG2t&87PwwYZxm7`D`EpP{ue&f7FX3BshP64AiFxwfxD0XafyA9wng*
z{937A#47zFec9H2Qvu!j7v*OZv0F7xF#8E6oS_`Y<lcdvr~~xU0<U>ECBz$~ajXwG
z{MBWY7)${TOpceh<gdQ?j`e%@>%Y#J|LuIQr3EbSKTPo;9G2p!AhC{dZ!6^R_WcKa
z$X_`TZVglzn|=P=5$it<`Tm=8e`|Yu@sCDn5^_JjD&ub}jw<)sz=D_#qc$luD6o+R
z<*$TD!Hz}nlRq`c+<r5Z9REL6MWPp21K+NxQ2%O$gm10!`Tjf}_?C#qHcIkCPaI8>
zlP*$nSkBnrGP#X3j99<!r*`FEp%0H5IC6RM`Cp=8yBHT2(|Z!2A}>W8rHi|054Zk0
z{J%cM|1Z`1$MH`b`Pb$@uDJeBH~y#j|69S>H;SU>f_qXbLI0KpKzxi{39aFa*OYOX
z`0~{hc%~$?wenKI(5nEHAHB;tPlgR1={h1#r^Es2(5yrG*^d{>?F96&R##=<xAZS(
zQ06^|S?_r0IM@J+xqm%!`^As)h88&Ph=-0x0l8?=P;~SVECa-v`*^e|Z4f~B(waS@
z@kSxW4hM({Ug1)-K*YjjOS#+KE?mFfcgtDM{D*C;$j^eBoE$VQJAh`k*+!CaasZOn
zae1p8EneACmt8pTN4>2T7f!bQw(7YAVC~eE-dHM_ocqu{bbI#Z)sG1I<c7&C`1yZG
zVsrl~i5b%H(p+<b-jU2#f#4%}=Lv2$U#P!YawGvX3<x>py37E50~^*!u=r6>nF5n|
zv;g(OETP1Z6bp^!_hboSbyh(36Nl<DIW6vq)_Z;+2`9-iH9G2gxFH39ih{H^n{#@g
z_I@7sJfHdkvZo9e$Y_jNn}6}_^z3ZUt|~HBz^$wb-Sas-DamuQT^_}@rj{+8&*FAQ
zW9v(4^0#zg+^UJ=))Bj<+Cg2R?Go)kX0_O^NPnmLXS^s*Sl+hUj>cVo$wC931W@9f
zexgRk`;iP`hehbLS#XJ=D->F1aCk0XnbLTfCS*SwfW!@{y1pB}ADH7EzxZf~1k=)1
znx2)0DuiN`5?CpvElgSbnoXYqvh>MScAS1A1}LoS$!yj@inYC7@uH-6!+8swSX{aU
z>1n`tcma$KBFoMY<^K>rps}c^pCzfk0Oa!?6`|gr-YLS$$Y{w%N=zgSn7$j=H#fVw
zgv>aScv1!WdU_I*lAZWc81U6RJv{^Q&;mwkTbaT-6_h-h?aowaYVX(jsKExpSH~lF
z`tGGHhBdk}GC8}`&QBG?Xc=&Bo-F7CJTxU`e%DwB_|oWc(3IM2HzDyCY&l)#8UGkM
z3cjqJoXR8y!r{JXT{rJ9B+&Z;4YL>aRi?YM?m+XLL(Xg}F1MggtVYDopI>_brQCDS
z{I)X@MGK&*8>xa;c{g4vcqLO1P(U2cyu1-_-n=P-R7(7-@+KTfE}KIQUV8)%kLUKh
zh8DrOgVeYoShtsrPsTC-kH&Ia`==puqSvMS_7Ti&e=#Sk==a{&!UCUGpWY4fLzE2P
z+Cw8-v(cQkVr-DI+;6>Jse5hOf0GfGGt&K}h0b%+7@3&7$u45?-dj(IFNw8Qw=Bl=
z<f^7iX=D!PSlVr@uNw(PF}->76+Oy_;Dt1L62P>J8>cJ>QfZi&nAQdNdCJlO*a<YY
z9pyoY27NdgQhCCvc7J+&qzj^^X1boY0+4x8pY?ar(obm3IyMS@^BQJz4#=4Ws&q8f
zUAJdFJ2s8;?+|OlE%pnIjBlB=!iQDxd^3%+N?^QpQ}KAw-@o5%Ug+QVsi}G#<d>9`
z0O`cKk*;v^*R-@QBX<M|{l&GOtPRGIem8v?`Ux~0Xc!v2E260XNCn!qFkwACJr+B_
z@i6dg3rrw^s6QcqNNRMnR2r(8j=<89x1&5C4P_&~pYN`5tR}Aj0&8$2RSKJR%BPG^
zMMXt5ku{;A&H?)5Ab4aRvVin+$zXkMOlWA|nH4LCh{fY4LX0ddc2@S5qcs&#1o*_g
zf|Irr8OfQb4(|lcoz~YFG(j2*?`;wR0?T~oHq&<JXJKiXUywhj&$sm}-TP+j^JDUH
z_vxw-&Z*)VQb6S6CAKm4^iOiWJg>iRe)^i8PF<Gk=>>UB^G{r>(a9{E8!Oecy@kxB
zNS0Q$U={tUckY1xsZa{QjFmrcT@V)(*KgiPT}P+~VNokVcPJX%4!0%~y!NLv^{Xd#
zXRrE<xUWP}=>XpTfZO+k3l0qSuWB7<r>Da9o|t1z6gXD>L3Y4rZ$&5II?SuJZ}&s1
zs`jLPYMpP*<aaxht)E_)Q0l$ZoDi2Z0Wluxo2>x!DEgS4HE3yGUZOD^V0SP>G@+2?
zCw_u1oC!vQIhHwqJD|VScm~k+Mi%*bHj~(>u|VHA2q=CTd)btJ+ry>Umq9PDr~y(F
zP1MWM7vHWae{`=j`5XYc%}j<%=gQ(&tMVa$Ru>CEAnsMGrDEuB-@fICo$mLvWvWta
zD2LYUeVpr^%vmh9-TRQ<=xPJViH42*fDKPOs|Yedbm)1r2^;jjXO6@pAR~xRjiaPO
zB$AO?l;5YSyCXMKS65e&SGRf8S`(Vs|CJ~{YgOw@O{R*x90dNanBreG9ce^KewMT?
z(c5durOQ3-8m;Dv2*<v$RX>{oMg)-1fA*p3Qvl#7f7c4V;}M<SwOdSZI<Zns*U{10
z!o_*^(1L!AHDBk(NiU$iB<9zBXg4KXGCeaFA0Ka2?;0_MK{Y&8{5}h@c`>J@cy@Ze
zi5)7m34;Q9G#lG`Gk!Vy(4)Hmz^VDzmjWaPmv;p5q5*;8P$iN(p%HsuR@mbON%|GP
zs*X<gY!@ToPua0k2j+mQW_U_UN{nLEX!PiI9;w7v;P7T?Fgu!l*%a>r!VR79Vq){!
z=LPi8`TC7|+wQda`5|tdWyijJd6}l}jiy7|tyY*qC=fP*)b3I^l{oraR#v}<L&?8H
z51wd&tjVDVH2Pa%0?U6*UtA2F-rimdHd6B15?))Yf}$cJld`$M-ZjP+um`$*RXHIb
zPEg!yn$sj-rAv0JYp5RxJb1erB$8m>W0_l745gNvbgj?e-rjO^bLZ`t>3|IZVd7wI
zw!a{A0sx?e7a!`0nr}~?7s+MOJrnNJ5)QTF4Jj!Be;^tz<@93v?H-&0L>K)yJxB^_
z^F`=|e9xgn>wU>zx51Mys7Rb_FNRIx&D=rCG2Y?Ys@>z;nP-a>g*|y`&3|Lup_it;
zz^aqEj_gxF9S4Zm^hX{VssE%+N?QrHCmpgjWeqvSg1l<Dp`oD*Lq;zHm6AlP`_AR9
zt#`6A;!6=u2SLVp-L>}fZ&_FX8C+dcv#6xR_i)sjQSO>a!|DElJbS$Q2;d;eQ+6{o
zwqer2msa3ouk_fg+TQL5{<q6tE)Dl*lahsxVb|ch)MaJOLX6~r#Rlu{wpQGCR$&-7
z5^d?9eC=Tj%6C`Co&Y12kW+CRG*mqTP|*1P{p9m)>O^?7jmZbc<)P;BX#TOSXH!+6
zms)f!Pnne}FhzBRf4tuxc`ya}ePj~>i|p7Dl%jIwIX@R@T7AO`ZDGB5`Ksv@#qXA%
zore9*OFjm{T)^`Lh&lZo$T?5NJT>h$a7ybrpU~$4%U}^qLAPr@>%4<xcXOY<p25Br
zw~ekA!>4&Os!Z|43LbGimX*}kB0{j!j{&@hh0ocx+FC{tS@bAKDpEWlhs}2X;7^|E
zXFxm083oCp1q9<fKW=v-WEv77uq2$267h9Dn=NMb%2*x}Q&)HH$_)p4a=&O_pZD<N
zoF;z=9A2me<o!HzPeZApZy6blxEwH`>vef$Z(a$V-U%9|lm39)^N4(Y$mpb_lvK>T
zM~yKq$mC`%{Q2IaQnEF+KFL-AViAs^Dke&*^NCnriT*4&Jzjk(Nx<v+`n#m8ZONEI
z>BNLS38B$zm1Mq{uS~$KOKq&3f!17{p6gvHrdr7buwh*Yb~9Y_6czs&Fo;oa-?7<3
zqkI3s^`Vqif$j_X8-@A48?vq-9BicPjN3XTb65z`Ndi?b)#sA<iaP2t^A$(FM)&=N
z=1gb08ttQ{=A)5p27I&RT8AHl;*4Ohh+Ec505NEIUQQmQF+B4G0?2#3rAzxac7CIC
z=1otA&!=LEJyr4HXo{<>`cK3PLpxTWRQP~9yp0I@i9qyUP6+~<|JQ`i{I<^fCE%i1
zBXlzOYxw`)+j)P3{nrS6urEB_5rAoC)3!ts<E0aD5&)5KRKSAZ`WXdI<LZ}Dk3VKB
z{<r4)HFBVrA-`#0d(G&a;Cifq4K6x!HZe|dZv>|21F8-8Z%589J7VGGf)`5Y;yR>a
zi~!lPK0-bkmMB6^d`On>WCO{)aQbRAe~-KU>JWulq%|AhRq7(ofQ<oSyXC*3IK%)e
z;KPUh=Zl^Q|7$Zq%CbFRZU99`eYpp=?}{}`Q6>D3I|9Twz|tZA$*tg=PNKM^?vjrH
zX_l4mJt>`(O9N#_eG-$s6#C1~JYz=}P91YLF3DAIEYh84!%A6M(#vdwT$1m}e*L9W
zPyW&_fMNnP>xBfGqzi52Uvl*F0%)X>yC)xNhB1OHrRP=u?u)>~{ku;X*eFccNCS{z
z|IPp3ozn?S!dobU|CjF~zkP!z_us7-r0*4M5tuj3K;>EJMEt+>0&fd&Hu7E^la&~N
z6oNqSr4=Gk!nDKUS#pL_R!95wYUAvk*acU#+F6<W2KxTk>>p4GL#KgQzUeIMZS`tG
z@IDSO0njTa4Hv2oO(MKfoK?IKjX>ZxtoMjG^g;p2S%dtnb0^zo6%#S^WV(W$K8XA%
z&Q!hwwmR5aITQlk#C!hpIH|_9g;a`eWzsVa@cnRGhp{m)O7;stNfPoA)6ofT{XJe}
zhnsr{&`>;=I?5G4Hqvl_MA+<ourfD4yt6ab-8Lg4ic>R_b>`bpKDPXm#uMd*NAN-p
zJ&E69Fl@_-pkWPA4uR}BJwx`_EH7wWmkC?V;WR*)V&amj-KRbce`Dj<(<9eUj!Z3*
zt}q1oGdc>kcbVHx^)|r-C3@g-t&3MD{m7In@ZACc&9dooZES1+_6TUsmj_3?D=sdp
z>nDMD|6SfPplz8FV#TrbCmnh*nf=$@U^E4!M)K>|!x(e&^UDDS1n4J6h{c%-v&{H-
z`s&;6I8lQ-ufvs0B!JHK8$Ol;7W`@stqGiXVp$c6(`OB}HUpS|A8n$w1o+~9GV3Ym
z4Je=nzwA$W%@;;?0jA;mNd!=;fenST?v7W9PMPR5YYY*9sbl|xnPKIQO))>PXI5(i
zxuFPNa>PZyXoOxt$YXdW{+bW2YiBQ0|FHbQplK~aOmy!pZp{z9c#+g{b$fYqp9;w+
zfm4f~sRD_B@R_mvi9ur#LV_23KI_8`@P^Gs<EfS@WX`xj>n8Y_M>mR?jodMwt6ACh
za2j58Obq$Oy0zgRv+<3jVnlp}a|N(L<RRs{vATt-dVc(m>ja!gp-%xw%HWa-I1b+G
zjXVE?$Ki^Br9@$!0{>4A@+;mdz$<`U9gUQ}toLdx2H>}2tvB9mb?lE+*1V93BwMU0
z4vDanwaN3mDWIm0N(Qe-KATp)7a*@G8JluYM&Fs}w)oB4v1ixNU;_py&i1yr2B(G%
z%#PBIh{ytk#cZVQGhTFZGLr69sHn48l8`+FV&i4Vef2*j3m*Zk03L5R+8U~R=BrUq
z?03^12X8cR;0B3d%3U&l_#P9JKpPkv7l)zSy>_|K0!FnrXr7p>*0F^(-`?K7h_Sjl
z9616qkb&RiHRzA;!)?wYvvRU?if>P>66|3mMlD7zA;;CbEAtD$oUl>Y?V&LX!X=A~
zNj0;blGo4(z~jg}DzhfED$%cGKUX8A`90X8F+q|h3@h<F5)Z)$X|j)p@BZ-ZsBu`7
zM`yRTZ8zumGVg@a*t_L>`QA7IMH91zlNaeb5|zMe^g7Uh&%GCb;=(M=kg*9Zm;V-}
z>s5~enCzk0O&TvgK6Y}}{*le$8Z@e7MR!g&zo39mfS*8u>KXx9@6kW(!W-Z1{T(8j
z`mK|OCADOrmrv;U{9DfnblQs^z;~3T!3Ej!*dHhR?&do`fBrl_Z$N2ilp_)a!@pX!
zaB?aKUTdN;E+(eY>A+ISwW#IOedNMiiMK&{Wi7C+Q${9;ECyf)^X`td{*V`BCuoM)
zSlA^?^*(^P9az=!N}_8bFY6U^FRACps*@#6O--fy3bbG=!mLY8L!LwFCpdJ$L4g)l
z7Qw+HIWj$Z%<<m@!6v*ndq83VsDPAEBwZk23m>0zg-*=>dY6tzKz_zNESi^<6*$ho
z5=U|XnT62Xd3FF#8HA-EpJ|){8N_Z=d?otI!c57lP*96YzoeMP)clu*%jQMi>{&$h
zp>s1}S$zAl4P~B`>dBYq#K-p^?2&dZ?hLZ8EncHa22jVdX5YV54-E^=`%A6@zX9vO
z!Jh$uKRm^8qYVVSE^)E3{}l&svcmQM4irG@pbMm9$PTCG&X-L{`-hzXl0zgFQW==>
z?)ILCv*irDS1to2>Kb`@dkM~c{7nygb@BQBlq6-zw+Sx%P3`^t52@wScH?ysY7-+6
zUtlDhx$hid&;b6F|AV7jR-cI%XP<PX1V{ob5ranG-M;4NeeRDR!xgUzcVPi}FV_bm
zj{Yq%^Oy@dV3=pSv<Cy`iSZtIN*^091CTyn=}~WRDI?_wdqvPFs077&V!j9NgSR#|
zj;3pD7rM9+h~lgJmax{QN&Gdjhh+c(0}`A{WBM|ykjpLwjd?F_7=Uu!zwxYT$PB#R
z*w~OrTPCN#OZooY+We!(3S+6GM9)T;j=SBGWasEVS(@0(2h+tM{Ia!2ZW{jKsxO+r
z)=~B-G`=oY%z2j|4Y_g8ag~(ixdCU^@s^QIZ_3VDVH}U;@5lFVT>oqChrvke?f;r@
zz}dew^6Mh@?%AHL53HE9#n%^V6>VI%Ol+U({x7~OOQ-MO2Tb|@AdTy~iwRq&w|`$$
z>D|OE|Frg;wyy5q9}gElmtDWcC$4{q6mV9j;$YBuV8hg|PD@LxufO~LhB9GOQ&86y
z=tW?ctt{-@TIup_xwj&LQ637MD~&hF_XN%*`1$G0K3n(u+1tzN7xyGDdaiHF*PpQY
z=ED9%eX@3XHI4CGz#e`bp4Zmydd0LSCj2aL`-k}1=ts5R<A9TMfr)`G6;FPbzh|BP
zto;AMH<_Q`{r-`bmIfT01P)Hv_IBOdnOj~|)b(JNxR?mrFZQh&2WRU(Exa9E5X}AF
z`~H-u@}I9)Gsdf!?AmYecWqU;v!(B4yP)Qan_TCzTT7q0mL{R7qV+6^ISx3aK5No3
zX`Vkypot4<p#~PiEAM6IAFz(P&+sg5ou}r*Me77T_>-O6+iG{^Sob|{jry{Gv%ag-
zruGG^m+HI&HAE*lc`?msI;RI5Z0G8<2W|0G=tN$|+o1YrHfW8phw{1=+(+JW02`()
zjkg7Xtt}5b8Q@tqnu5Tg{hSvL<+={H)*ZT75wS@AD)5Ax33f4=?-_v&R;gFz%XW(~
zC?sBAxMYDa&!kI#MUR7y#L3`0V%TtzlP#ld-@f18j_MLBi+*b_W9;E!%gA$?x=$p<
zprig*5aXHLmU^XzI$#4=@z$5MvkuM>xjRQPyoSN$*F~Yiu&%FnCp;3aIeRvSQ;~Ov
zvjIbgeb%v5<<fu^Nh|j&?(i?zoD@@NHtR-N%}?Nl!qtDd7#pT!HrY=Et}Ny`+Fkp_
z%Z<T1ESssJ;?R8o0p}zuaQl51xcv?egR{(e?i|1n;knZ%0BrMqdME*G`N4+aA!qP3
zsJ@a0F3@H0Py~jL3uu!q?EIexHVHt*i4f{!JE%p9b|?^J%dO7E`B9)?uic@f#}D30
zdtt%>i6)|t34-s|McLcCp+FPV1O_e9zKD6`5V3B9ELDDBq5}2_m^yh}=<m~|z+|w5
zKm5p3EFpr@=mwuj)L;Oio+Ljs0fq_KQHAiC8T3#A&qfKbL3cV684$QPId5>O?@k0d
zAH0Vd<v=Cq(sT(E?)C<te_pA6+Hpj{1gI3-Axp@oFCC~n0917dIAI6WrXt_A07zv(
t4|;;cDasOW@Yd~?MleN4wa4Y(^2ZFVZar>gOat1%;OXk;vd$@?2>}1m)h+-4

diff --git a/04-portfolio/assets/proj-icici.png b/04-portfolio/assets/proj-icici.png
deleted file mode 100644
index 5d0cfbc0cfa900104537a24c68f474f82a3740c4..0000000000000000000000000000000000000000
GIT binary patch
literal 0
HcmV?d00001

literal 18498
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

diff --git a/04-portfolio/assets/proj-niyo.png b/04-portfolio/assets/proj-niyo.png
deleted file mode 100644
index 7ed4845875b5936ed6906c8e32f054973558fccb..0000000000000000000000000000000000000000
GIT binary patch
literal 0
HcmV?d00001

literal 19039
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
b_K)9{XEEc7`)if~J;mVZ>gTe~DWM4f>q}{d

diff --git a/04-portfolio/case-studies/shiplink-zero-login-status-portal.md b/04-portfolio/case-studies/shiplink-zero-login-status-portal.md
deleted file mode 100644
index fb7e8ba..0000000
--- a/04-portfolio/case-studies/shiplink-zero-login-status-portal.md
+++ /dev/null
@@ -1,127 +0,0 @@
-# Case Study: ShipLink — Zero-Login Capability-URL Client Status & Sign-Off Architecture
-
-> **Author:** Sarwan Singh — Lead Software Engineer & Anthropic Certified Claude Architect (Associate)
-> **Companion Product:** `digital-lab/01-product-factory/02-products/shiplink`
-> **Architecture Pattern:** Phased Serverless Evolution (Zero-Cost Client-Side Capability Smoke Test $\rightarrow$ Event-Driven AWS Serverless Production)
-
----
-
-## 1. Problem Statement & Architectural Context
-
-Boutique software agencies, technical consultants, and engineering squads face an identity friction bottleneck: **non-technical clients and executive stakeholders refuse to create accounts or remember passwords** for internal delivery tools (`Jira`, `Linear`, `Asana`). Consequently, teams spend ~15–20% of weekly engineering/PM capacity assembling manual screenshots and Slack/email updates, while formal milestone sign-offs stay unrecorded.
-
-### Core Design Constraints (FR & NFR)
-
-| Requirement | Target Specification |
-|---|---|
-| **`FR-1` Zero-Login Client Access** | Clients view live project progress, inspect staging previews, and submit milestone approvals via a single magic URL without OAuth/passwords. |
-| **`FR-2` Automated Dev-Event Sync (Phase 2)** | Ingest GitHub PR merges and Linear/Jira status transitions asynchronously to advance client-visible milestones automatically. |
-| **`FR-3` Tamper-Evident Sign-Off Audit** | Every client approval or change request records immutable timestamp, IP/user-agent hash, and optional feedback note. |
-| **`NFR-1` Phased FinOps Discipline** | **$0/month** during Phase 1 market validation (stateless edge); **< $10/month** at 50,000 monthly magic-link views in Phase 2 AWS Serverless. |
-| **`NFR-2` Latency & Availability** | Client link resolution `< 120 ms` p95 globally via CDN/Edge caching + single-digit ms DynamoDB point reads. |
-| **`NFR-3` Security (Capability URLs)** | High-entropy 128-bit+ unguessable URL capability tokens (`>= 22` base64url chars), separate read vs. approve scopes, optional expiry/revocation, zero secret leakage in referrer headers. |
-
----
-
-## 2. System Architecture (Phased Evolution)
-
-### Phase 1: $0 Validation Architecture (Static Edge + Compressed Fragment Capability State)
-Before provisioning cloud databases, Phase 1 validates user demand and willingness-to-pay (`$0` AWS bill) by serializing board state into URL-safe Base64 inside the URL `#d=` fragment. Because browser URL fragments are **never transmitted to HTTP servers**, sensitive sprint titles stay out of edge access logs while still sharing identically across devices.
-
-### Phase 2: Production AWS Event-Driven Serverless Architecture
-
-```mermaid
-flowchart LR
-    subgraph Clients["Clients & Builders (Browser / Mobile)"]
-        U1["Agency Lead / Consultant\n(Workspace Admin)"]
-        U2["External Client / CTO\n(Zero-Login Magic URL)"]
-    end
-
-    subgraph Edge["Edge & Static UI (CloudFront / Vercel)"]
-        UI["Next.js App + Static Assets"]
-    end
-
-    subgraph Ingestion["Event Ingestion & Sync"]
-        GH["GitHub / Linear Webhooks"]
-        APIGW["AWS API Gateway (HTTP API)"]
-        EB["Amazon EventBridge"]
-    end
-
-    subgraph Compute["Serverless Domain Services (Node.js / TypeScript Lambdas)"]
-        L1["Board & Magic-Link Service\n(Generate / Revoke Tokens)"]
-        L2["Webhook Normalizer Lambda\n(Signature Verify -> Domain Event)"]
-        L3["Sign-Off Audit Lambda\n(Idempotent Approval + Receipts)"]
-        L4["Notification Fan-Out Lambda\n(SES Email / Slack Block Kit)"]
-    end
-
-    subgraph Data["Persistence (Single-Table NoSQL)"]
-        DDB[("Amazon DynamoDB\nSingle-Table + TTL + Streams")]
-    end
-
-    U1 --> UI
-    U2 -->|"GET /m/:token"| UI
-    UI --> APIGW
-    GH -->|"HMAC-SHA256 Signed"| APIGW
-    APIGW --> L1
-    APIGW --> L2
-    APIGW --> L3
-    L1 <--> DDB
-    L3 --> DDB
-    L2 -->|"Emit MilestoneUpdated"| EB
-    EB --> L1
-    DDB -->|"DynamoDB Streams\n(ApprovalRecorded)"| EB
-    EB --> L4
-```
-
----
-
-## 3. DynamoDB Single-Table Data Model & Access Patterns
-
-Designed for deterministic single-digit millisecond reads without cross-table joins or N+1 queries.
-
-| Entity | Partition Key (`PK`) | Sort Key (`SK`) | `GSI1PK` (Workspace Index) | `GSI1SK` |
-|---|---|---|---|---|
-| **Workspace** | `WS#<workspaceId>` | `META` | `OWNER#<emailHash>` | `WS#<workspaceId>` |
-| **Project Board** | `BOARD#<boardId>` | `META` | `WS#<workspaceId>` | `BOARD#<updatedAt>` |
-| **Magic Capability Token** | `TOKEN#<sha256(rawToken)>` | `LINK` | `BOARD#<boardId>` | `TOKEN#<scope>` |
-| **Milestone Item** | `BOARD#<boardId>` | `MS#<order>#<milestoneId>` | — | — |
-| **Sign-Off Audit Event** | `BOARD#<boardId>` | `AUDIT#<isoTimestamp>#<uuid>` | — | — |
-| **Smoke-Test / Pro Lead** | `LEAD#<emailHash>` | `WAITLIST#<ts>` | `TIER#<selectedTier>` | `LEAD#<ts>` |
-
-### Core Access Patterns
-1. **Resolve Client Magic Link (`< 10 ms`):** `GetItem(PK = TOKEN#sha256(token))` $\rightarrow$ validates `status == ACTIVE && expiresAt > now` $\rightarrow$ fetches `boardId` $\rightarrow$ `Query(PK = BOARD#<boardId>)` returning `META` + `MS#*` items in **one single partition query**.
-2. **Idempotent Client Approval:** Conditional `UpdateItem` on `MS#*` (`attribute_not_exists(approvedAt)` or `version == expectedVersion`) + atomic `TransactWriteItems` appending an immutable `AUDIT#*` record.
-3. **Revoke / Rotate Compromised Link:** `DeleteItem` or `status = REVOKED` on `TOKEN#<hash>` instantly invalidates access at the edge without touching board data.
-
----
-
-## 4. Architecture Decision Records (ADRs)
-
-### ADR-001: Capability URLs (Hashed Tokens) vs. Passwordless Email OTP Sessions
-- **Context:** Traditional "passwordless" portals email a 6-digit OTP or magic login cookie, which breaks when a CEO forwards the link to a VP in Slack.
-- **Decision:** Store **only the SHA-256 hash** of a 128-bit cryptographic URL token in DynamoDB (`TOKEN#<sha256>`), scoped to either `READ_APPROVE` (client) or `ADMIN` (creator), with instant revocation and `Referrer-Policy: no-referrer`.
-- **Trade-off Accepted:** Anyone holding the URL can view the sprint card (acceptable for non-PII milestone progress); sensitive invoice/banking attachments are strictly excluded or gated behind optional 4-digit PIN challenge in Pro tier.
-
-### ADR-002: URL-Fragment State (`#d=`) for Phase 1 Validation Before Provisioning AWS
-- **Context:** Building DynamoDB + Cognito + Webhook infra before validating user demand creates weeks of sunk engineering cost.
-- **Decision:** Launch Phase 1 as a pure static Next.js build encoding state into the URL fragment (`#d=`).
-- **Outcome:** **$0/month cloud burn**, zero server PII exposure, instant cross-device sharing, and real user conversion telemetry before writing a single AWS Lambda handler.
-
-### ADR-003: DynamoDB Single-Table Design over PostgreSQL (RDS/Aurora)
-- **Context:** Workloads are overwhelmingly bursty point lookups (`GET /m/:token`) and ordered milestone queries per board—never ad-hoc multi-table BI analytics.
-- **Decision:** DynamoDB On-Demand Single-Table + Streams.
-- **Outcome:** Eliminates VPC cold-starts, RDS idle monthly minimums (~$15–$50/mo), and connection-pool exhaustion under traffic spikes (e.g., Show HN front page). Scales from `$0.00` idle to millions of reads seamlessly.
-
-### ADR-004: Amazon EventBridge Decoupling for GitHub/Linear Webhooks & Notifications
-- **Context:** GitHub/Linear webhooks enforce strict timeout windows (~3–10s), while downstream Slack/SES notifications and AI summary formatting can lag or fail transiently.
-- **Decision:** Ingestion Lambda strictly validates HMAC-SHA256 webhook signatures, normalizes into a canonical domain event (`MilestoneSyncRequested`), emits to **EventBridge**, and returns `202 Accepted` in `< 50 ms`. Downstream consumers process with built-in retry + SQS Dead-Letter Queue (DLQ).
-
----
-
-## 5. FinOps Cost Model (Phase 1 vs. Phase 2 Scale)
-
-| Monthly Traffic Tier | Phase 1 (Static Edge) | Phase 2 (AWS Serverless Estimate) |
-|---|---|---|
-| **0 – 10,000 Views** *(Smoke Test)* | **$0.00 / mo** (Vercel/Cloudflare Free Tier) | ~$0.00 – $1.50 / mo (AWS Free Tier) |
-| **50,000 Magic-Link Views + 5,000 Approvals** | **$0.00 / mo** | **~$3.80 – $6.50 / mo** (API GW + Lambda + DynamoDB On-Demand + SES) |
-| **Gross Margin @ 50 Pro Teams ($39/mo = $1,950 MRR)** | N/A | **~99% infrastructure margin** |
diff --git a/04-portfolio/sarwanlabs/app/architecture/page.tsx b/04-portfolio/sarwanlabs/app/architecture/page.tsx
index 569725e..bae2640 100644
--- a/04-portfolio/sarwanlabs/app/architecture/page.tsx
+++ b/04-portfolio/sarwanlabs/app/architecture/page.tsx
@@ -1,14 +1,5 @@
 import Link from "next/link";
-
-const method = [
-  "Requirements and scope — separate must-haves from nice-to-haves before drawing anything.",
-  "Capacity and constraints — scale, latency, budget, deadlines, and the team that will operate it.",
-  "Data and API model — the invariants that must hold, and the contracts that protect them.",
-  "Components and selection — the simplest option that fits; justify anything exotic.",
-  "Failure handling — retries, queues, dead letters, recovery, and who is paged.",
-  "Trade-offs and ADRs — what we give up, why, and which alternative was rejected.",
-  "Verification — a test, a load run, or a measurable check that would catch a bad decision.",
-];
+import ArchitectureMethod from "@/components/architecture-method";

 export default function Architecture() {
   return (
@@ -32,16 +23,7 @@ export default function Architecture() {
               <h2>Seven steps, in order</h2>
             </div>
           </div>
-          <ol className="method">
-            {method.map((item, index) => (
-              <li key={item}>
-                <div>
-                  <strong>Step {index + 1}</strong>
-                  <p>{item}</p>
-                </div>
-              </li>
-            ))}
-          </ol>
+          <ArchitectureMethod />
         </div>
       </section>

@@ -85,7 +67,7 @@ export default function Architecture() {
             than expected.
           </p>
           <div className="actions">
-            <Link className="btn" href="/projects">Case studies</Link>
+            <Link className="btn" href="/case-studies">Case studies</Link>
             <Link className="btn alt" href="/about">About</Link>
           </div>
         </div>
diff --git a/04-portfolio/sarwanlabs/app/globals.css b/04-portfolio/sarwanlabs/app/globals.css
index 5be762a..8125bbe 100644
--- a/04-portfolio/sarwanlabs/app/globals.css
+++ b/04-portfolio/sarwanlabs/app/globals.css
@@ -1,19 +1,26 @@
 :root {
-  --paper: #f5f2ea;
-  --paper-2: #ece7db;
-  --ink: #17130e;
-  --muted: #544d40;
-  --line: #d5ccba;
-  --accent: #2b5a4d;
-  --accent-ink: #f7f5ee;
-  --sans: "Geist", system-ui, -apple-system, "Segoe UI", sans-serif;
-  --display: "Instrument Serif", Georgia, "Times New Roman", serif;
-  --mono: "Geist Mono", ui-monospace, "SFMono-Regular", monospace;
+  --paper: #0b0b0e;
+  --paper-2: #111216;
+  --paper-3: #23262f;
+  --ink: #f4f1ea;
+  --muted: #a7a49e;
+  --line: #262932;
+  --accent: #6e8eff;
+  --accent-strong: #2f54eb;
+  --amber: #f59e0b;
+  --accent-ink: #0b0b0e;
+  --sans: var(--font-sans, Inter, system-ui, -apple-system, "Segoe UI", sans-serif);
+  --display: var(--font-sans, Inter, system-ui, -apple-system, "Segoe UI", sans-serif);
+  --mono: var(--font-mono, ui-monospace, "SFMono-Regular", Menlo, monospace);
 }

-* { box-sizing: border-box; }
+* {
+  box-sizing: border-box;
+}

-html { scroll-behavior: smooth; }
+html {
+  scroll-behavior: smooth;
+}

 body {
   margin: 0;
@@ -25,10 +32,17 @@ body {
   -webkit-font-smoothing: antialiased;
 }

-a { color: inherit; }
+::selection {
+  background: var(--accent);
+  color: #0b0b0e;
+}
+
+a {
+  color: inherit;
+}

 :where(a, button, input, select, textarea):focus-visible {
-  outline: 2px solid var(--accent);
+  outline: 2px solid var(--amber);
   outline-offset: 3px;
 }

@@ -43,10 +57,24 @@ a { color: inherit; }
   text-decoration: none;
 }

-.skip-link:focus { top: 16px; }
+.skip-link:focus {
+  top: 16px;
+}
+
+.sr-only {
+  position: absolute;
+  width: 1px;
+  height: 1px;
+  padding: 0;
+  margin: -1px;
+  overflow: hidden;
+  clip: rect(0, 0, 0, 0);
+  white-space: nowrap;
+  border: 0;
+}

 .wrap {
-  max-width: 1140px;
+  max-width: 1280px;
   margin: 0 auto;
   padding: 0 32px;
 }
@@ -54,8 +82,8 @@ a { color: inherit; }
 .site-header {
   position: sticky;
   top: 0;
-  z-index: 20;
-  background: var(--paper);
+  z-index: 30;
+  background: rgba(11, 11, 14, 0.96);
   border-bottom: 1px solid var(--line);
 }

@@ -64,40 +92,139 @@ a { color: inherit; }
   align-items: center;
   justify-content: space-between;
   gap: 24px;
-  min-height: 68px;
+  min-height: 72px;
   flex-wrap: wrap;
 }

 .brand {
   font-family: var(--display);
-  font-size: 24px;
-  letter-spacing: -0.01em;
+  font-size: 18px;
+  font-weight: 700;
+  letter-spacing: -0.02em;
   text-decoration: none;
   display: inline-flex;
   align-items: center;
   min-height: 44px;
+  color: var(--ink);
 }

 .site-nav {
   display: flex;
-  flex-wrap: wrap;
-  gap: 4px 20px;
+  align-items: center;
+  gap: 2px;
 }

 .site-nav a {
   display: inline-flex;
   align-items: center;
   min-height: 44px;
-  font-size: 14px;
+  padding: 0 12px;
+  font-size: 13px;
+  color: var(--muted);
+  text-decoration: none;
+  border-radius: 6px;
+}
+
+.site-nav a:hover,
+.site-nav a[aria-current="page"] {
+  color: var(--ink);
+  background: var(--paper-2);
+}
+
+.header-actions {
+  display: flex;
+  align-items: center;
+  gap: 10px;
+}
+
+.nav-cta {
+  display: inline-flex;
+  align-items: center;
+  min-height: 44px;
+  padding: 0 14px;
+  background: var(--accent-strong);
+  color: #f4f1ea;
+  border: 1px solid var(--accent-strong);
+  border-radius: 6px;
+  text-decoration: none;
+  font-size: 13px;
+  font-weight: 600;
+  white-space: nowrap;
+}
+
+.nav-cta:hover {
+  background: #7d9aff;
+  border-color: #7d9aff;
+}
+
+.nav-toggle {
+  display: none;
+  align-items: center;
+  gap: 10px;
+  min-height: 44px;
+  padding: 0 12px;
+  background: transparent;
+  color: var(--ink);
+  border: 1px solid var(--line);
+  border-radius: 6px;
+  font-family: var(--mono);
+  font-size: 11px;
+  letter-spacing: 0.08em;
+  text-transform: uppercase;
+  cursor: pointer;
+}
+
+.nav-toggle[aria-expanded="true"] {
+  background: var(--paper-3);
+}
+
+.nav-toggle span:last-child {
+  font-size: 18px;
+  line-height: 1;
+}
+
+.mobile-nav {
+  display: none;
+}
+
+.mobile-nav.is-open {
+  display: block;
+}
+
+.mobile-nav nav {
+  display: flex;
+  flex-direction: column;
+  gap: 4px;
+  padding: 12px 0 16px;
+}
+
+.mobile-nav nav a {
+  min-height: 44px;
+  display: inline-flex;
+  align-items: center;
+  padding: 0 12px;
   color: var(--muted);
   text-decoration: none;
+  border-radius: 6px;
 }

-.site-nav a:hover { color: var(--ink); }
+.mobile-nav nav a:hover,
+.mobile-nav nav a[aria-current="page"] {
+  color: var(--ink);
+  background: var(--paper-2);
+}

-main { display: block; }
+.mobile-nav .btn {
+  margin: 8px 12px 16px;
+}

-.hero { padding: 76px 0 64px; }
+main {
+  display: block;
+}
+
+.hero {
+  padding: 76px 0 64px;
+}

 .hero-grid {
   display: grid;
@@ -117,10 +244,10 @@ main { display: block; }

 h1 {
   font-family: var(--display);
-  font-weight: 400;
-  font-size: clamp(40px, 5vw, 68px);
-  line-height: 1.03;
-  letter-spacing: -0.02em;
+  font-weight: 700;
+  font-size: clamp(34px, 5.6vw, 72px);
+  line-height: 0.98;
+  letter-spacing: -0.03em;
   margin: 0 0 20px;
 }

@@ -149,17 +276,25 @@ h1 {
   border: 1px solid var(--ink);
   text-decoration: none;
   font-size: 14px;
+  font-weight: 600;
 }

 .btn.alt {
   background: transparent;
   color: var(--ink);
+  border-color: var(--line);
 }

 .btn:hover {
   background: var(--accent);
   border-color: var(--accent);
-  color: var(--accent-ink);
+  color: #f4f1ea;
+}
+
+.btn.alt:hover {
+  background: var(--paper-3);
+  border-color: var(--accent);
+  color: #f4f1ea;
 }

 .hero-art {
@@ -167,7 +302,11 @@ h1 {
   background: var(--paper-2);
 }

-.hero-art svg { display: block; width: 100%; height: auto; }
+.hero-art svg {
+  display: block;
+  width: 100%;
+  height: auto;
+}

 .art-head,
 .art-foot {
@@ -182,10 +321,18 @@ h1 {
   color: var(--muted);
 }

-.art-head { border-bottom: 1px solid var(--line); }
-.art-foot { border-top: 1px solid var(--line); }
+.art-head {
+  border-bottom: 1px solid var(--line);
+}

-section { padding: 72px 0; border-top: 1px solid var(--line); }
+.art-foot {
+  border-top: 1px solid var(--line);
+}
+
+section {
+  padding: 80px 0;
+  border-top: 1px solid var(--line);
+}

 .sec-head {
   display: flex;
@@ -205,9 +352,10 @@ section { padding: 72px 0; border-top: 1px solid var(--line); }

 h2 {
   font-family: var(--display);
-  font-weight: 400;
-  font-size: 34px;
-  letter-spacing: -0.01em;
+  font-weight: 600;
+  font-size: clamp(28px, 3vw, 44px);
+  line-height: 1.05;
+  letter-spacing: -0.025em;
   margin: 0;
 }

@@ -217,20 +365,28 @@ h2 {
   text-decoration: none;
 }

-.sec-head a:hover { color: var(--ink); }
+.sec-head a:hover {
+  color: var(--ink);
+}

-.rows { border-top: 1px solid var(--line); }
+.rows {
+  border-top: 1px solid var(--line);
+}

 .row {
   display: grid;
   grid-template-columns: 150px 44px 1fr auto 26px;
   gap: 20px;
   align-items: center;
-  padding: 22px 0;
+  padding: 22px 12px;
   border-bottom: 1px solid var(--line);
   text-decoration: none;
 }

+.row:hover {
+  background: var(--paper-2);
+}
+
 .row .idx,
 .row .meta {
   font-family: var(--mono);
@@ -238,13 +394,19 @@ h2 {
   color: var(--muted);
 }

-.row .title { font-size: 18px; }
+.row .title {
+  font-size: 18px;
+  font-weight: 500;
+}

 .row .arr {
   transition: transform 0.18s ease, color 0.18s ease;
 }

-.row:hover .arr { transform: translateX(4px); color: var(--accent); }
+.row:hover .arr {
+  transform: translateX(4px);
+  color: var(--accent);
+}

 .split {
   display: grid;
@@ -264,9 +426,13 @@ h3 {
   margin: 0 0 8px;
 }

-p { margin: 0 0 16px; }
+p {
+  margin: 0 0 16px;
+}

-p:last-child { margin-bottom: 0; }
+p:last-child {
+  margin-bottom: 0;
+}

 .prose p,
 .split p,
@@ -293,6 +459,7 @@ p:last-child { margin-bottom: 0; }
   padding: 7px 10px;
   border-radius: 999px;
   color: var(--muted);
+  background: var(--paper-2);
 }

 .evidence {
@@ -308,6 +475,7 @@ p:last-child { margin-bottom: 0; }
   font-size: 11px;
   letter-spacing: 0.12em;
   text-transform: uppercase;
+  color: var(--accent);
 }

 .evidence p {
@@ -326,7 +494,9 @@ p:last-child { margin-bottom: 0; }
   color: var(--muted);
 }

-.timeline { border-top: 1px solid var(--line); }
+.timeline {
+  border-top: 1px solid var(--line);
+}

 .job {
   display: grid;
@@ -344,9 +514,15 @@ p:last-child { margin-bottom: 0; }
   color: var(--muted);
 }

-.job h3 { margin: 0 0 6px; }
+.job h3 {
+  margin: 0 0 6px;
+}

-.job p { margin: 0; color: var(--muted); max-width: 70ch; }
+.job p {
+  margin: 0;
+  color: var(--muted);
+  max-width: 70ch;
+}

 .index {
   font-family: var(--mono);
@@ -381,15 +557,27 @@ p:last-child { margin-bottom: 0; }
   color: var(--accent);
 }

-.method p { margin: 0; color: var(--muted); }
+.method p {
+  margin: 0;
+  color: var(--muted);
+}

-.method strong { display: block; }
+.method strong {
+  display: block;
+}

 @media (max-width: 760px) {
-  .method li { grid-template-columns: 36px 1fr; gap: 12px; }
+  .method li {
+    grid-template-columns: 36px 1fr;
+    gap: 12px;
+  }
 }

-.site-footer a { display: inline-flex; align-items: center; min-height: 44px; }
+.site-footer a {
+  display: inline-flex;
+  align-items: center;
+  min-height: 44px;
+}

 .site-footer {
   border-top: 1px solid var(--line);
@@ -404,26 +592,102 @@ p:last-child { margin-bottom: 0; }
 .footer-inner {
   display: flex;
   justify-content: space-between;
-  gap: 16px;
+  gap: 24px;
+  flex-wrap: wrap;
+}
+
+.footer-nav {
+  display: flex;
   flex-wrap: wrap;
+  gap: 4px 16px;
+}
+
+.footer-nav a {
+  color: var(--ink);
+}
+
+.footer-nav a:hover {
+  color: var(--accent);
 }

 @media (max-width: 900px) {
   .hero-grid,
   .split,
-  .grid-3 { grid-template-columns: 1fr; gap: 36px; }
-  .hero { padding: 48px 0 40px; }
+  .grid-3 {
+    grid-template-columns: 1fr;
+    gap: 36px;
+  }
+  .hero {
+    padding: 56px 0 40px;
+  }
+  .site-nav {
+    display: none;
+  }
+  .nav-toggle {
+    display: inline-flex;
+  }
+  .header-actions .nav-cta {
+    display: none;
+  }
+  .mobile-nav {
+    display: none;
+  }
+  .mobile-nav.is-open {
+    display: block;
+  }
 }

 @media (max-width: 760px) {
-  .wrap { padding: 0 20px; }
-  h1 { font-size: 40px; }
-  h2 { font-size: 28px; }
-  section { padding: 56px 0; }
-  .row { grid-template-columns: 1fr auto; gap: 12px; }
+  .wrap {
+    padding: 0 20px;
+  }
+  h1 {
+    font-size: 40px;
+  }
+  h2 {
+    font-size: 28px;
+  }
+  section {
+    padding: 56px 0;
+  }
+  .row {
+    grid-template-columns: 1fr auto;
+    gap: 12px;
+  }
   .row .idx,
-  .row .meta { display: none; }
-  .job { grid-template-columns: 1fr; gap: 8px; }
-  .header-inner { min-height: 60px; }
-  .site-nav { gap: 0 16px; }
-}
+  .row .meta {
+    display: none;
+  }
+  .job {
+    grid-template-columns: 1fr;
+    gap: 8px;
+  }
+  .header-inner {
+    min-height: 60px;
+  }
+  .site-nav {
+    gap: 0 16px;
+  }
+  .mobile-nav nav a {
+    padding: 0 4px;
+  }
+  .mobile-nav .btn {
+    margin-left: 4px;
+    margin-right: 4px;
+  }
+}
+
+@media (prefers-reduced-motion: reduce) {
+  html {
+    scroll-behavior: auto;
+  }
+
+  *,
+  *::before,
+  *::after {
+    animation-duration: 0.01ms !important;
+    animation-iteration-count: 1 !important;
+    transition-duration: 0.01ms !important;
+    scroll-behavior: auto !important;
+  }
+}
\ No newline at end of file
diff --git a/04-portfolio/sarwanlabs/app/layout.tsx b/04-portfolio/sarwanlabs/app/layout.tsx
index 575a6d9..d461224 100644
--- a/04-portfolio/sarwanlabs/app/layout.tsx
+++ b/04-portfolio/sarwanlabs/app/layout.tsx
@@ -1,12 +1,11 @@
 import type { Metadata } from "next";
-import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
+import { Inter, JetBrains_Mono } from "next/font/google";
 import "./globals.css";
 import SiteHeader from "../components/site-header";
 import SiteFooter from "../components/site-footer";

-const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
-const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });
-const display = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-display" });
+const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
+const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

 export const metadata: Metadata = {
   title: "Sarwan Singh — SarwanLabs",
@@ -16,13 +15,15 @@ export const metadata: Metadata = {

 export default function RootLayout({ children }: { children: React.ReactNode }) {
   return (
-    <html lang="en" className={`${geist.variable} ${mono.variable} ${display.variable}`}>
+    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
       <body>
-        <a className="skip-link" href="#main">Skip to content</a>
+        <a className="skip-link" href="#main">
+          Skip to content
+        </a>
         <SiteHeader />
         <main id="main">{children}</main>
         <SiteFooter />
       </body>
     </html>
   );
-}
+}
\ No newline at end of file
diff --git a/04-portfolio/sarwanlabs/app/page.tsx b/04-portfolio/sarwanlabs/app/page.tsx
index 01a1c6f..d040f9b 100644
--- a/04-portfolio/sarwanlabs/app/page.tsx
+++ b/04-portfolio/sarwanlabs/app/page.tsx
@@ -3,36 +3,50 @@ import { projects } from "../lib/content";

 function Diagram() {
   return (
-    <svg viewBox="0 0 520 380" role="img" aria-label="Diagram of a request flowing through an API, a queue, workers, and a datastore">
-      <rect x="0" y="0" width="520" height="380" fill="#ece7db" />
-      <g fontFamily="ui-monospace, monospace" fontSize="13" fill="#17130e">
-        <rect x="40" y="60" width="110" height="56" fill="#f5f2ea" stroke="#17130e" strokeWidth="1.5" />
-        <text x="95" y="93" textAnchor="middle">Client</text>
+    <svg
+      viewBox="0 0 520 380"
+      role="img"
+      aria-label="Diagram of a request flowing through an API, a queue, workers, and a datastore"
+    >
+      <rect x="0" y="0" width="520" height="380" fill="#111216" />
+      <g fontFamily="ui-monospace, monospace" fontSize="13" fill="#f4f1ea">
+        <rect x="40" y="60" width="110" height="56" fill="#23262f" stroke="#6e8eff" strokeWidth="1.5" />
+        <text x="95" y="93" textAnchor="middle">
+          Client
+        </text>

-        <rect x="210" y="60" width="120" height="56" fill="#f5f2ea" stroke="#17130e" strokeWidth="1.5" />
-        <text x="270" y="93" textAnchor="middle">API</text>
+        <rect x="210" y="60" width="120" height="56" fill="#23262f" stroke="#6e8eff" strokeWidth="1.5" />
+        <text x="270" y="93" textAnchor="middle">
+          API
+        </text>

-        <rect x="400" y="60" width="80" height="56" fill="#f5f2ea" stroke="#17130e" strokeWidth="1.5" />
-        <text x="440" y="93" textAnchor="middle">Data</text>
+        <rect x="400" y="60" width="80" height="56" fill="#23262f" stroke="#6e8eff" strokeWidth="1.5" />
+        <text x="440" y="93" textAnchor="middle">
+          Data
+        </text>

-        <rect x="210" y="230" width="120" height="56" fill="#f5f2ea" stroke="#17130e" strokeWidth="1.5" />
-        <text x="270" y="263" textAnchor="middle">Workers</text>
+        <rect x="210" y="230" width="120" height="56" fill="#23262f" stroke="#6e8eff" strokeWidth="1.5" />
+        <text x="270" y="263" textAnchor="middle">
+          Workers
+        </text>

-        <rect x="400" y="230" width="80" height="56" fill="#f5f2ea" stroke="#17130e" strokeWidth="1.5" />
-        <text x="440" y="263" textAnchor="middle">Queue</text>
+        <rect x="400" y="230" width="80" height="56" fill="#23262f" stroke="#6e8eff" strokeWidth="1.5" />
+        <text x="440" y="263" textAnchor="middle">
+          Queue
+        </text>

-        <path d="M150 88 H205" stroke="#17130e" strokeWidth="1.5" strokeDasharray="5 7" />
-        <path d="M330 88 H395" stroke="#17130e" strokeWidth="1.5" strokeDasharray="5 7" />
-        <path d="M270 116 V225" stroke="#17130e" strokeWidth="1.5" strokeDasharray="5 7" />
-        <path d="M330 258 H395" stroke="#17130e" strokeWidth="1.5" strokeDasharray="5 7" />
-        <path d="M440 116 V225" stroke="#17130e" strokeWidth="1.5" strokeDasharray="5 7" />
+        <path d="M150 88 H205" stroke="#6e8eff" strokeWidth="1.5" strokeDasharray="5 7" />
+        <path d="M330 88 H395" stroke="#6e8eff" strokeWidth="1.5" strokeDasharray="5 7" />
+        <path d="M270 116 V225" stroke="#6e8eff" strokeWidth="1.5" strokeDasharray="5 7" />
+        <path d="M330 258 H395" stroke="#6e8eff" strokeWidth="1.5" strokeDasharray="5 7" />
+        <path d="M440 116 V225" stroke="#6e8eff" strokeWidth="1.5" strokeDasharray="5 7" />
       </g>
     </svg>
   );
 }

 export default function Home() {
-  const featured = projects.filter((p) => p.featured).slice(0, 3);
+  const featured = projects.filter((project) => project.featured).slice(0, 3);

   return (
     <>
@@ -47,14 +61,24 @@ export default function Home() {
               in TypeScript/Node and AWS.
             </p>
             <div className="actions">
-              <Link className="btn" href="/projects">View work</Link>
-              <Link className="btn alt" href="/architecture">How I approach a system</Link>
+              <Link className="btn" href="/case-studies">
+                View work
+              </Link>
+              <Link className="btn alt" href="/architecture">
+                How I approach a system
+              </Link>
             </div>
           </div>
           <div className="hero-art">
             <Diagram />
-            <div className="art-head"><span>Request path</span><span>sync + async</span></div>
-            <div className="art-foot"><span>SarwanLabs</span><span>diagram 01</span></div>
+            <div className="art-head">
+              <span>Request path</span>
+              <span>sync + async</span>
+            </div>
+            <div className="art-foot">
+              <span>SarwanLabs</span>
+              <span>diagram 01</span>
+            </div>
           </div>
         </div>
       </section>
@@ -64,13 +88,13 @@ export default function Home() {
           <div className="sec-head">
             <div>
               <p className="index">01 — Selected work</p>
-              <h2>Built, measured, or documented end to end</h2>
+              <h2>Selected work, with the reasoning left in</h2>
             </div>
-            <Link href="/projects">All projects</Link>
+            <Link href="/case-studies">All case studies</Link>
           </div>
           <div className="rows">
             {featured.map((project, index) => (
-              <Link className="row" key={project.slug} href={`/projects/${project.slug}`}>
+              <Link className="row" key={project.slug} href={`/case-studies/${project.slug}`}>
                 <span className="idx">{String(index + 1).padStart(2, "0")}</span>
                 <span className="title">{project.title}</span>
                 <span className="meta">Design exercise · {project.year}</span>
@@ -119,12 +143,12 @@ export default function Home() {
           <div>
             <h3>Where to look next</h3>
             <p>
-              <Link href="/writing">Writing</Link> · <Link href="/experience">Experience</Link> ·{" "}
-              <Link href="/resume">Resume</Link>
+              <Link href="/writing">Writing</Link> · <Link href="/systems-lab">Systems Lab</Link> ·{" "}
+              <Link href="/experience">Experience</Link> · <Link href="/resume">Resume</Link>
             </p>
           </div>
         </div>
       </section>
     </>
   );
-}
+}
\ No newline at end of file
diff --git a/04-portfolio/sarwanlabs/app/projects/[slug]/page.tsx b/04-portfolio/sarwanlabs/app/projects/[slug]/page.tsx
index a82b789..6779c34 100644
--- a/04-portfolio/sarwanlabs/app/projects/[slug]/page.tsx
+++ b/04-portfolio/sarwanlabs/app/projects/[slug]/page.tsx
@@ -1,68 +1,11 @@
-import Link from "next/link";
-import { notFound } from "next/navigation";
-import { getAllSlugs, getProject } from "../../../lib/content";
+import ProjectDetail, { generateStaticParams } from "@/components/case-studies/ProjectDetail";

-export function generateStaticParams() {
-  return getAllSlugs().map((slug) => ({ slug }));
-}
+export { generateStaticParams };

-export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
-  const { slug } = await params;
-  const project = getProject(slug);
-  if (!project) notFound();
-
-  return (
-    <>
-      <section className="hero">
-        <div className="wrap">
-          <p className="index">
-            <Link href="/projects">Work</Link> / {project.evidence}
-          </p>
-          <h1>{project.title}</h1>
-          <p className="lede">{project.summary}</p>
-          <p className="index">
-            {project.year} · {project.stack.join(" · ")} · {project.evidence}
-          </p>
-        </div>
-      </section>
-
-      <section>
-        <div className="wrap">
-          <div className="split">
-            <div>
-              <p className="index">Problem</p>
-              <h2>What has to be true</h2>
-              <p className="prose">{project.problem}</p>
-            </div>
-            <div>
-              <p className="index">Approach</p>
-              <h2>How it was modelled</h2>
-              <p className="prose">{project.approach}</p>
-            </div>
-          </div>
-
-          <div className="evidence">
-            <strong>{project.evidence}</strong>
-            <p>{project.evidenceNote}</p>
-            <p className="evidence-provenance">{project.provenance}</p>
-          </div>
-
-          <div style={{ marginTop: 48 }}>
-            <p className="index">Design choices</p>
-            <h2>What the exercise covers</h2>
-            <ul className="stack" style={{ marginTop: 16 }}>
-              {project.outcomes.map((outcome) => (
-                <li key={outcome}>{outcome}</li>
-              ))}
-            </ul>
-          </div>
-
-          <div className="actions" style={{ marginTop: 40 }}>
-            <Link className="btn alt" href="/architecture">How I approach systems</Link>
-            <Link className="btn alt" href="/projects">All projects</Link>
-          </div>
-        </div>
-      </section>
-    </>
-  );
-}
+export default function ProjectDetailRoute({
+  params,
+}: {
+  params: Promise<{ slug: string }>;
+}) {
+  return <ProjectDetail params={params} indexHref="/projects" indexLabel="Projects" />;
+}
\ No newline at end of file
diff --git a/04-portfolio/sarwanlabs/app/projects/page.tsx b/04-portfolio/sarwanlabs/app/projects/page.tsx
index 4d197b7..22ee9cc 100644
--- a/04-portfolio/sarwanlabs/app/projects/page.tsx
+++ b/04-portfolio/sarwanlabs/app/projects/page.tsx
@@ -1,41 +1,5 @@
-import Link from "next/link";
-import { projects } from "../../lib/content";
+import CaseStudiesIndex from "@/components/case-studies/CaseStudiesIndex";

-export default function ProjectsIndex() {
-  return (
-    <>
-      <section className="hero">
-        <div className="wrap">
-          <p className="index">Work</p>
-          <h1>Projects, with the reasoning left in.</h1>
-          <p className="lede">
-            Six design exercises and reconstructed scenarios. Each one states what it covers and
-            what evidence it does not have. No production deployments or measured results are claimed.
-          </p>
-        </div>
-      </section>
-
-      <section>
-        <div className="wrap">
-          <div className="sec-head">
-            <div>
-              <p className="index">Index</p>
-              <h2>Six exercises</h2>
-            </div>
-            <span className="index">06</span>
-          </div>
-          <div className="rows">
-            {projects.map((project, index) => (
-              <Link className="row" key={project.slug} href={`/projects/${project.slug}`}>
-                <span className="idx">{String(index + 1).padStart(2, "0")}</span>
-                <span className="title">{project.title}</span>
-                <span className="meta">{project.year} · {project.evidence}</span>
-                <span className="arr">→</span>
-              </Link>
-            ))}
-          </div>
-        </div>
-      </section>
-    </>
-  );
-}
+export default function Projects() {
+  return <CaseStudiesIndex variant="projects" indexHref="/projects" />;
+}
\ No newline at end of file
diff --git a/04-portfolio/sarwanlabs/app/resume/page.tsx b/04-portfolio/sarwanlabs/app/resume/page.tsx
index dd99d31..cbffa01 100644
--- a/04-portfolio/sarwanlabs/app/resume/page.tsx
+++ b/04-portfolio/sarwanlabs/app/resume/page.tsx
@@ -7,15 +7,20 @@ export default function Resume() {
       <section className="hero">
         <div className="wrap">
           <p className="index">Resume</p>
-          <h1>A short CV, and the full PDF.</h1>
-          <p className="lede">
-            Lead software engineer moving toward solution architecture. About a decade in backend and
-            distributed systems, with a focus on AWS, TypeScript/Node, and reliability.
-          </p>
-          <div className="actions">
-            <a className="btn" href="/resume.pdf" download>Download PDF (A4)</a>
-            <Link className="btn alt" href="/contact">Get in touch</Link>
-          </div>
+                    <h1>A short CV, and a conversation.</h1>
+                    <p className="lede">
+                      Lead software engineer moving toward solution architecture. About a decade in backend and
+                      distributed systems, with a focus on AWS, TypeScript/Node, and reliability. The full CV
+                      is available on request through the contact page; it is not hosted as a public file.
+                    </p>
+                    <div className="actions">
+                      <Link className="btn" href="/contact">
+                        Request the full CV
+                      </Link>
+                      <Link className="btn alt" href="/projects">
+                        See work
+                      </Link>
+                    </div>
         </div>
       </section>

diff --git a/04-portfolio/sarwanlabs/components/site-footer.tsx b/04-portfolio/sarwanlabs/components/site-footer.tsx
index 89b47ca..590dbd1 100644
--- a/04-portfolio/sarwanlabs/components/site-footer.tsx
+++ b/04-portfolio/sarwanlabs/components/site-footer.tsx
@@ -1,14 +1,20 @@
 import Link from "next/link";
+import { utilityNavigation } from "@/lib/navigation";

 export default function SiteFooter() {
   return (
     <footer className="site-footer">
       <div className="wrap footer-inner">
         <span>SarwanLabs — architecture, build, and evidence</span>
-        <span>
-          <Link href="/contact">Contact</Link> · <Link href="/resume">Resume</Link>
-        </span>
+        <nav className="footer-nav" aria-label="Footer">
+          {utilityNavigation.map((link) => (
+            <Link key={link.href} href={link.href}>
+              {link.label}
+            </Link>
+          ))}
+          <Link href="/contact">Contact</Link>
+        </nav>
       </div>
     </footer>
   );
-}
+}
\ No newline at end of file
diff --git a/04-portfolio/sarwanlabs/components/site-header.tsx b/04-portfolio/sarwanlabs/components/site-header.tsx
index 273358d..8d3b7f7 100644
--- a/04-portfolio/sarwanlabs/components/site-header.tsx
+++ b/04-portfolio/sarwanlabs/components/site-header.tsx
@@ -1,21 +1,98 @@
+"use client";
+
 import Link from "next/link";
-import { navigation } from "@/lib/navigation";
+import { usePathname } from "next/navigation";
+import { useEffect, useState } from "react";
+import {
+  primaryCta,
+  primaryNavigation,
+  utilityNavigation,
+} from "@/lib/navigation";
+
+function isActive(pathname: string | null, href: string) {
+  if (!pathname) return false;
+  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
+}

 export default function SiteHeader() {
+  const pathname = usePathname();
+  const [open, setOpen] = useState(false);
+
+  useEffect(() => {
+    setOpen(false);
+  }, [pathname]);
+
+  useEffect(() => {
+    if (!open) return;
+    const onKeyDown = (event: KeyboardEvent) => {
+      if (event.key === "Escape") setOpen(false);
+    };
+    document.addEventListener("keydown", onKeyDown);
+    return () => document.removeEventListener("keydown", onKeyDown);
+  }, [open]);
+
   return (
     <header className="site-header">
       <div className="wrap header-inner">
         <Link className="brand" href="/">
           SarwanLabs
         </Link>
-        <nav className="site-nav" aria-label="Main">
-          {navigation.map((link) => (
-            <Link key={link.href} href={link.href}>
+
+        <nav className="site-nav" aria-label="Primary">
+          {primaryNavigation.map((link) => (
+            <Link
+              key={link.href}
+              href={link.href}
+              aria-current={isActive(pathname, link.href) ? "page" : undefined}
+            >
               {link.label}
             </Link>
           ))}
         </nav>
+
+        <div className="header-actions">
+          <Link className="nav-cta" href={primaryCta.href}>
+            {primaryCta.label}
+          </Link>
+          <button
+            className="nav-toggle"
+            type="button"
+            aria-expanded={open}
+            aria-controls="mobile-nav"
+            onClick={() => setOpen((value) => !value)}
+          >
+            <span className="sr-only">{open ? "Close navigation" : "Open navigation"}</span>
+            <span>{open ? "Close" : "Menu"}</span>
+            <span aria-hidden="true">{open ? "×" : "≡"}</span>
+          </button>
+        </div>
+      </div>
+
+      <div id="mobile-nav" className={open ? "mobile-nav is-open" : "mobile-nav"}>
+        <nav aria-label="Mobile">
+          {primaryNavigation.map((link) => (
+            <Link
+              key={link.href}
+              href={link.href}
+              aria-current={isActive(pathname, link.href) ? "page" : undefined}
+            >
+              {link.label}
+            </Link>
+          ))}
+          {utilityNavigation.map((link) => (
+            <Link
+              key={link.href}
+              href={link.href}
+              aria-current={isActive(pathname, link.href) ? "page" : undefined}
+            >
+              {link.label}
+            </Link>
+          ))}
+        </nav>
+        <Link className="btn" href={primaryCta.href}>
+          {primaryCta.label}
+        </Link>
       </div>
     </header>
   );
-}
+}
\ No newline at end of file
diff --git a/04-portfolio/sarwanlabs/lib/content.test.ts b/04-portfolio/sarwanlabs/lib/content.test.ts
index bae6378..261a50d 100644
--- a/04-portfolio/sarwanlabs/lib/content.test.ts
+++ b/04-portfolio/sarwanlabs/lib/content.test.ts
@@ -3,9 +3,21 @@ import { getAllSlugs, getProject, projects } from "./content";

 describe("project content", () => {
   it("has six unique slugs", () => {
-    expect(projects).toHaveLength(6);
-    expect(new Set(getAllSlugs()).size).toBe(6);
-  });
+      expect(projects).toHaveLength(6);
+      expect(new Set(getAllSlugs()).size).toBe(6);
+    });
+
+    it("retains exactly three currently validated featured records", () => {
+      const featured = projects.filter((project) => project.featured);
+      expect(featured).toHaveLength(3);
+      expect(new Set(featured.map((project) => project.slug))).toEqual(
+        new Set([
+          "concurrent-seat-booking",
+          "outbox-resilience-observability",
+          "governed-rag-llm-gateway",
+        ]),
+      );
+    });

   it("records provenance and design-only evidence for every project", () => {
     for (const project of projects) {
diff --git a/04-portfolio/sarwanlabs/lib/navigation.test.ts b/04-portfolio/sarwanlabs/lib/navigation.test.ts
index 2747de0..274a2bc 100644
--- a/04-portfolio/sarwanlabs/lib/navigation.test.ts
+++ b/04-portfolio/sarwanlabs/lib/navigation.test.ts
@@ -1,26 +1,56 @@
 import { describe, expect, it } from "vitest";
-import { navigation } from "./navigation";
+import {
+  navigation,
+  primaryCta,
+  primaryNavigation,
+  utilityNavigation,
+} from "./navigation";

 const routes = new Set([
   "/",
+  "/systems-lab",
+  "/case-studies",
   "/about",
-  "/experience",
+  "/contact",
   "/projects",
+  "/experience",
   "/architecture",
   "/writing",
   "/resume",
-  "/contact",
 ]);

 describe("navigation", () => {
-  it("has seven internal links", () => {
-    expect(navigation).toHaveLength(7);
+  it("has five primary and five utility links", () => {
+    expect(primaryNavigation).toHaveLength(5);
+    expect(utilityNavigation).toHaveLength(5);
+    expect(navigation).toHaveLength(5);
+  });
+
+  it("exposes the Stitch primary path and a conversation CTA", () => {
+    expect(primaryNavigation.map((link) => link.label)).toEqual([
+      "Home",
+      "Systems Lab",
+      "Case Studies",
+      "About",
+      "Contact",
+    ]);
+    expect(primaryCta).toEqual({ href: "/contact", label: "Start a Conversation" });
+  });
+
+  it("keeps compatibility routes in the utility set", () => {
+    expect(utilityNavigation.map((link) => link.href)).toEqual([
+      "/projects",
+      "/experience",
+      "/architecture",
+      "/writing",
+      "/resume",
+    ]);
   });

   it("points only at known internal routes", () => {
-    for (const link of navigation) {
+    for (const link of [...primaryNavigation, ...utilityNavigation]) {
       expect(link.href.startsWith("/")).toBe(true);
       expect(routes.has(link.href)).toBe(true);
     }
   });
-});
+});
\ No newline at end of file
diff --git a/04-portfolio/sarwanlabs/lib/navigation.ts b/04-portfolio/sarwanlabs/lib/navigation.ts
index 6316d4f..392179b 100644
--- a/04-portfolio/sarwanlabs/lib/navigation.ts
+++ b/04-portfolio/sarwanlabs/lib/navigation.ts
@@ -1,9 +1,19 @@
-export const navigation = [
-  { href: "/projects", label: "Work" },
+export const primaryNavigation = [
+  { href: "/", label: "Home" },
+  { href: "/systems-lab", label: "Systems Lab" },
+  { href: "/case-studies", label: "Case Studies" },
   { href: "/about", label: "About" },
+  { href: "/contact", label: "Contact" },
+] as const;
+
+export const utilityNavigation = [
+  { href: "/projects", label: "Projects" },
   { href: "/experience", label: "Experience" },
   { href: "/architecture", label: "Architecture" },
   { href: "/writing", label: "Writing" },
   { href: "/resume", label: "Resume" },
-  { href: "/contact", label: "Contact" },
 ] as const;
+
+export const primaryCta = { href: "/contact", label: "Start a Conversation" } as const;
+
+export const navigation = primaryNavigation;
\ No newline at end of file
diff --git a/04-portfolio/sarwanlabs/public/resume.pdf b/04-portfolio/sarwanlabs/public/resume.pdf
deleted file mode 100644
index 0f1ef7d8869d1089623d05c48f98c03a0095f9f6..0000000000000000000000000000000000000000
--- a/04-portfolio/sarwanlabs/public/resume.pdf
+++ /dev/null
@@ -1,132 +0,0 @@
-SARWAN SINGH                                             Location: Delhi NCR, India | Phone: +91-7503317063
-                                         Email: sar1singh90@gmail.com | LinkedIn: linkedin.com/in/sar1singh
-Lead Software Engineer — Backend
-Architecture, Cloud Microservices (AWS)
-& Distributed Systems
-
-PROFESSIONAL SUMMARY
-
-  Result-driven Lead Software Engineer and Anthropic Certified Claude Architect (Associate) with 10+ years of
-  experience in backend application architecture, solution design, and full-lifecycle software engineering across
-  global enterprise platforms (EPAM Systems), fintech digital banking (Niyo Solutions), and cloud consulting
-  (MediaAgility).
-
-  Successfully led large-scale application architecture and modernization initiatives, resolving complex cross-
-  system integration and interface challenges with a focus on performance, scalability, and Non-Functional
-  Requirements (FR/NFR).
-
-  Deep hands-on specialization in Node.js, TypeScript, JavaScript (ES6+), REST & Asynchronous Microservices,
-  Event-Driven Workflows, AWS (Lambda, SQS, SNS, EC2, S3), Docker, Kubernetes, Apache Kafka, MySQL, and
-  MongoDB.
-
-  Proven track record leading cross-functional engineering squads (5–10+ engineers), authoring technical solution
-  notes, defining API contracts, managing automated CI/CD pipelines, and applying GenAI & agentic workflows for
-  SDLC efficiency.
-
-TECHNICAL & ARCHITECTURAL SKILLS
-
-Architecture & Design: Application Architecture, Solution Architecture, System Design (HLD/LLD), Microservices,
-Event-Driven Architecture, Asynchronous Messaging, RESTful API Design & Governance, FR/NFR Modeling, SOLID
-Principles, Design Patterns, Application Modernization.
-Backend & Core Engineering: Node.js (Backend Service Development, Asynchronous Workers & Performance
-Optimization), TypeScript, JavaScript (ES6+), REST APIs, Webhook & Cron Pipelines, Linux Shell Scripting.
-
-Cloud, Containers & DevOps: Amazon Web Services (AWS Lambda, SQS, SNS, EC2, S3, CDN & WAF), Docker,
-Kubernetes, Apache Kafka, Bitbucket Pipelines, GitHub Actions / CI/CD, Grafana Alerting & Monitoring (plus prior cloud
-experience on GCP).
-Databases & AI Architecture: MySQL, MongoDB, Relational & NoSQL Data Modeling, Query Optimization, Agentic AI
-Architecture (Claude Certified Architect – Associate), Model Context Protocol (MCP), Multi-Agent Orchestration,
-Applied GenAI for SDLC.
-
-WORK EXPERIENCE
-
-EPAM Systems — Lead Software Engineer                                           July 2023 – Present
-
-Client: Cox Automotive (US) • Project: Digital Retail Platform for Automobiles
-
-Architecture Design & System Integration: Drive architectural design discussions, evaluate service integration
-strategies, and establish REST and asynchronous API contracts across multiple distributed teams building Cox
-Automotive’s Digital Retail ecosystem.
-
-Solution Design & Requirement Engineering: Partner with client stakeholders and product owners to gather business
-requirements, author technical solution notes, define NFRs, and deliver accurate sprint and release estimations.
-
-Backend Platform Engineering & Release Governance: Lead backend service development, code reviews,
-performance optimization, production release execution, and critical alert monitoring across Node.js, TypeScript, and
-
-AWS (Lambda, SQS, SNS, EC2, S3).
-
-Technical Leadership & AI-Augmented SDLC: Mentor engineering team members through complex architectural
-troubleshooting, requirement analysis, SOLID design practices, and applied GenAI workflows for SDLC efficiency.
-Finnew Solutions Pvt. Ltd. (Niyo Solutions) — Team Lead / Senior Software Engineer Jan 2021 – Nov 2022
-
-Product: NiyoMoney & NiyoX Digital Banking & Mutual Fund Wealth Platform • Team Size: 5 Devs, 3 QA, 1 EM
-
-   Fintech Microservices & Database Engineering: Designed, implemented, and optimized backend microservices using
-   Node.js, TypeScript, and ES6+ with MongoDB and MySQL to power goal-based mutual fund investments, SIP
-   creation, redemptions, real-time CAGR/P&L analytics, ITR interest forms, and insurance workflows.
-
-   "Invest the Change" Automated Micro-Investing Engine: Architected an event-driven spare-change investment
-   bucket that automatically aggregated round-up amounts from user banking transactions and auto-invested them into
-   selected mutual funds via AWS SQS/SNS, AWS Lambda, and Kafka.
-
-   NiyoX Banking Integration & Morningstar NAV Pipelines: Led backend API integration surfacing wealth portfolios
-   inside the NiyoX digital bank super-app and engineered automated daily cron jobs fetching live NAV updates from
-   Morningstar.
-
-   CI/CD Automation & Team Management: Configured automated CI/CD pipelines across Docker, Kubernetes,
-   Bitbucket Pipelines, GitHub, AWS (EC2, S3, Lambda), and Grafana, reducing average deployment time while
-   managing and mentoring a pod of 5+ developers and 3 QAs.
-
-MediaAgility Pvt. Ltd. (Acquired by Persistent Systems) — Technical Lead / Delivery  May 2016 – Sep 2020
-Manager
-
-Enterprise Cloud & Digital Transformation Consultancy • Gurugram, Delhi NCR
-
-Progressed from Individual Contributor to Technical Lead & Delivery Manager, leading cross-functional squads (up to
-8 Developers and 2 QAs) to architect and deliver 10+ enterprise backend, payment, IoT, and distributed cloud-
-
-compute solutions across the US, UK, and India.
-
-Owned end-to-end delivery lifecycle including client discovery, backend API architecture, database query
-optimization, sprint planning, code quality governance, and stakeholder demonstrations.
-
-1. ICICI Bank — University Fee & UPI Payment Platform (Delivery Manager & Tech Lead | Dec 2019 – Sep 2020 |
-Team: 8 Devs, 2 QA)
-Architected and delivered a digital fee-payment platform supporting full/partial tuition payments, payment
-scheduling, reminders, and campus merchant transactions integrated with ICICI Bank’s native UPI SDK
-(send/request money). Core Focus: Node.js REST APIs, UPI SDK Integration, Docker, Kubernetes, MySQL.
-
-2. Accanto Systems, UK — Cloud Cluster & Network Topology Platform (Delivery Manager & Tech Lead | Jan 2019
-– Dec 2019 | Team: 3 Devs, 1 QA)
-Led engineering for an interactive cluster-management platform enabling operators to monitor node health and start,
-update, stop, and wire distributed machines and software components across clusters. Core Focus: Node.js REST
-APIs, Distributed Cluster State Management, MySQL.
-
-3. Arrakis, UK — 100K+ Concurrent Task Cloud Compute Engine (Solution Designer & IC | Dec 2018 – Jan 2019)
-Designed an automated cloud compute platform for pharmaceutical chemical analysis capable of handling 100,000+
-concurrent CPU-intensive tasks—dynamically provisioning right-sized cloud VM instances (EC2 / Compute VMs)
-
-based on file size and formula complexity, streaming live task progress, executing automated retries, and auto-
-shutting down idle VMs upon completion. Core Focus: Node.js, Linux Shell Scripting, Cloud VMs, MySQL.
-
-4. Whirlpool, UK & India — ICS Supply Chain & KitchenAid Portals (Delivery Manager & Mentor | Dec 2016 – Dec
-2018 | Team: 4 Devs, 1 QA)
-Delivered multi-phase enterprise platforms for appliance stock/security gate passes, severity-based defect return
-approval workflows, bulk CSV ticketing, KitchenAid doorstep repairman booking, and automated scheduled cron
-jobs using Linux shell commands via EC2 CLI to sync files across remote servers. Core Focus: Node.js, Linux Shell
-Cron Automation, MySQL.
-
-5. Indus Towers IoT Analytics, Google "Internet Saathi", Federated Media (US) & Vizitator (Software Engineer |
-May 2016 – Sep 2017)
-Engineered backend services and reporting APIs for telecom tower IoT analytics (Indus Towers), rural smart-device
-telemetry reporting (Google’s Internet Saathi), multi-organization publisher campaign analytics (Federated Media
-US), and Aadhaar/PAN-verified visitor gate security (Vizitator).
-
-CERTIFICATIONS & EDUCATION
-
-Industry Certifications: Anthropic — Claude Certified Architect (Associate) (Agentic Systems, Multi-Agent
-Orchestration & MCP) • Google (Credly Verified) — Accelerate Development with Antigravity
-Bachelor of Technology (B.Tech) in Information Technology — Dr. A.P.J. Abdul Kalam Technical University 2013
-(AKTU), Lucknow (Aryan Institute of Technology)
-
diff --git a/README.md b/README.md
index f4d7a11..b1b9bd1 100644
--- a/README.md
+++ b/README.md
@@ -5,7 +5,7 @@ A working repository for software architecture, backend engineering, and cloud/A
 ## What's here

 - **EngineeringOS** — `03-projects/EngineeringOS`: curriculum, progress, interview practice, quality gates, and an optional solution-architect track.
-- **SarwanLabs** — `04-portfolio/sarwanlabs`: a static-first portfolio (Next.js App Router, static export) with home, about, experience, projects, project details, architecture, writing, resume, and contact.
+- **SarwanLabs** — `04-portfolio/sarwanlabs`: a static-first portfolio (Next.js App Router, static export) with home, about, experience, projects, project details, architecture, writing, resume, contact, Systems Lab, Case Studies, and case-study details.
 - **`00-control/`** — control docs, cheat sheets, and the Phase 0 audit/specification.
 - **`02-practice/`** — exercises and drills. **`01-learning/`** — notes.
 - **`apps/bootstrap/`** — AWS bootstrap assets.
@@ -26,7 +26,9 @@ The portfolio is static-first: no database, authentication, CMS, or dynamic back

 - Do not publish current or former employer/client names, internal documents, proprietary schemas, internal metrics, or confidential cases.
 - Portfolio projects are original synthetic scenarios or reconstructed educational exercises. None claims production delivery, measured results, or a live deployment.
-- The repository is public and assume anything committed can be read indefinitely. A CI guard fails builds when known confidential terms appear in public paths.
+- The resume PDF, legacy `proj-*` client images, and Shiplink case-study markdown are not publicly linked. The private backup is outside the repository. PDF text extraction, filename scanning, and image metadata review are part of the privacy gate.
+- Domain, email, and LinkedIn links remain disabled until independently verified. The current public contact path is GitHub only.
+- The repository is public and assume anything committed can be read indefinitely. A CI guard fails builds when known confidential terms appear in public paths. Git history is not rewritten.

 ## Repository boundaries

diff --git a/docs/phase0/AUDIT_AND_SPEC.md b/docs/phase0/AUDIT_AND_SPEC.md
index 1c8b059..b44bd44 100644
--- a/docs/phase0/AUDIT_AND_SPEC.md
+++ b/docs/phase0/AUDIT_AND_SPEC.md
@@ -2,7 +2,7 @@

 - **Date:** 2026-12-27
 - **Repository:** `sar1singh/engineering-foundations` (PUBLIC), branch `main`
-- **Base commit:** `0cd3e9f` ("Wire Solution Architect track as opt-in; scrub names from root README (#2)")
+- **Base commit:** `0cd3e9f` at audit time. The remote merge/Phase 1 base is `8460eb792cf91ef28b28a369eb1724ad760707f4`; local `main` remains stale at `0cd3e9f`.
 - **Mode:** read-only inspection. No application code was changed for this document.
 - **Scope:** whole repository, not just `03-projects/EngineeringOS`.

@@ -31,7 +31,7 @@ Method: every claim below was checked against a file in the working tree or via
 01-learning/                    empty (notes destination, unused)
 02-practice/dsa/                DSA practice material
 03-projects/EngineeringOS/      Next.js 16 App Router app: curriculum, progress, interview, quality gates
-04-portfolio/sarwanlabs/         Active SarwanLabs portfolio: Next.js static export, 9 page routes, 6 design exercises
+04-portfolio/sarwanlabs/         Active SarwanLabs portfolio: Next.js static export, 12 route modules (9 existing + `/systems-lab` + `/case-studies` + `/case-studies/[slug]`), 6 design exercises
 04-portfolio/case-studies/      Case-study content
 04-portfolio/_archive/          legacy static site + archived Astro project (with node_modules/dist)
 04-portfolio/                   PORTFOLIO_REDESIGN_SPEC.md, resume PDF
@@ -92,12 +92,12 @@ Next.js App Router at `app/` (not `src/app`), routes `/work`, `/work/[slug]`, `/
 ## 4. Portfolio inventory

 - `04-portfolio/lab-hub`: working Next.js hub; `/work` and `/work/[slug]` render `content/projects.ts`; `/learn` renders `content/learning.ts`; `/lab` and `/d/[slug]` are demo shells. README documents ports 3000/3001/3002 and a Docker Compose setup; demos are placeholder nginx static pages. **Retired 2026-12-27** — moved outside the public repo to a secure backup.
-- `04-portfolio/sarwanlabs/`: new static-first SarwanLabs portfolio (Next.js App Router, 8 routes, 6 projects), built 2026-12-27 with no lab-hub code or design carryover.
+- `04-portfolio/sarwanlabs/`: new static-first SarwanLabs portfolio (Next.js App Router, 12 route modules, 6 projects), built 2026-12-27 with no lab-hub code or design carryover. `/projects` and `/projects/[slug]` are shared-component compatibility wrappers; `/case-studies` and `/case-studies/[slug]` are canonical routes.
 - `04-portfolio/case-studies`: case-study content (inventory not exhaustively enumerated in this pass).
 - `04-portfolio/_archive/legacy-static`: old single-page site (`index.html`, `data.js`, `app.js`, `admin.html`).
 - `04-portfolio/_archive/sarwanlabs-astro-decap`: full Astro project (including `dist/`, `node_modules/`, `NDA_GUARDRAILS.md`, deploy plan). Generated/build output should not be carried forward.
 - `04-portfolio/Sarwan_Singh_Software_Architect_Resume.pdf`: resume artifact.
-- `04-portfolio/PORTFOLIO_REDESIGN_SPEC.md`: prior spec (light-first editorial, hosting/domain plan, NDA guardrails). It references former employer names and is dated 2026-12-22; needs the confidentiality pass below.
+- `04-portfolio/PORTFOLIO_REDESIGN_SPEC.md`: prior light-first editorial spec replaced by the approved dark graphite/cobalt/amber Stitch direction; privacy gate added; resume PDF and legacy assets removed/quarantined from the public worktree.
 - **Gaps:** no SarwanLabs home/about/resume/work/architecture/labs/demos/writing/contact set as an editorial site; no MDX/markdown content pipeline; no video/embed model; no public-demo registry; no accessibility/perf baseline.

 ---
@@ -132,7 +132,7 @@ Next.js App Router at `app/` (not `src/app`), routes `/work`, `/work/[slug]`, `/

 **Two products, one identity, no shared runtime.**

-- **SarwanLabs (public, static-first):** Next.js static export (existing app framework), light-first neutral editorial design, strong typography, thin rules, technical diagrams as inline SVG/MDX, generous whitespace. Routes: `/`, `/about`, `/resume`, `/work`, `/work/[slug]`, `/architecture`, `/labs`, `/demos`, `/writing`, `/writing/[slug]`, `/contact`. Content in MDX/markdown with frontmatter (project, demo, writing, diagram). No database, no auth, no server functions at launch. Deploy only with explicit approval; DNS/domain not purchased.
+- **SarwanLabs (public, static-first):** Next.js static export (existing app framework), approved dark graphite/cobalt/amber Stitch design, Inter/JetBrains Mono, strong typography, thin rules, technical diagrams as inline SVG, generous whitespace. Current route modules: `/`, `/about`, `/experience`, `/projects`, `/projects/[slug]`, `/architecture`, `/writing`, `/resume`, `/contact`, `/systems-lab`, `/case-studies`, `/case-studies/[slug]`. `/projects` and `/projects/[slug]` are shared-component compatibility wrappers; `/case-studies` and `/case-studies/[slug]` are canonical. Content in TS data with evidence/provenance; no database, no auth, no server functions at launch. Deploy only with explicit approval; DNS/domain not purchased. This map is a corrected target/addendum; the pre-correction `/work`, `/labs`, `/demos`, and `/writing/[slug]` routes are historical and are not current.
 - **EngineeringOS (private/local, stateful):** remains the source of truth for curriculum, progress, assessments, sessions, and career-readiness. Existing Next.js/Prisma app evolves in place; storage abstraction stays; new tables for sessions/events/assessments/submissions; planner reads progress and emits one recommendation with prerequisite risk.
 - **Connection:** portfolio consumes curated, published summaries (MDX/JSON), not live learner data. No bi-directional sync. AI provider stays behind a replaceable interface; no new agent framework.
 - **Design guardrails:** no gradients/glassmorphism/dashboard-card-grid patterns, no fake metrics, no auto-playing motion, accessible contrast and keyboard flow, mobile-first PWA shell later (service worker + notifications only after a device test; no claim of background delivery).
@@ -145,7 +145,7 @@ Next.js App Router at `app/` (not `src/app`), routes `/work`, `/work/[slug]`, `/
 |---|---|---|---|
 | 0 | This audit/spec | Founder review; decisions recorded on visibility, content scrub, first milestone | — |
 | 1 | Verified spec + backlog owner (this doc, then refinements) | Scope frozen for phase 2; no code changes | Phase 0 |
-| 2 | SarwanLabs static prototype: home, about, work index + one case study, resume, responsive, light editorial, `npm run build` passing | Locally viewable; no confidential strings; Lighthouse a11y/perf sanity check; PR reviewed | Phase 1 |
+| 2 | SarwanLabs static prototype: home, about, projects index + details, resume, Systems Lab landing, Case Studies index/detail, responsive, dark Stitch, `npm run build` passing | Locally viewable; no confidential strings; privacy gate clean; screenshot/DOM checklist; PR reviewed | Phase 1 |
 | 3 | Reconcile career execution track with canonical syllabus: explicit method spine, map/reuse the one existing topic, 10 mapping decisions, no duplicate IDs | Mapping doc updated; tests for IDs/prereqs; no new syllabus store | Phase 1 |
 | 4 | Learner state: sessions/events/assessments/submissions tables, repository methods, validated events, migration path check | Migration runs; events carry source/timestamp/evidence; UI reads service | Phase 3 |
 | 5 | Autonomous planner + teaching protocol: diagnostic → lesson → checks → exercise → assessment → feedback → next; override with prerequisite warning | Planner tests with fixture progress; no topic complete from view alone | Phase 4 |
@@ -180,7 +180,7 @@ Rules: one phase per PR where possible; no deployment/domain/VPS without explici
 - [ ] No `node_modules`/`dist`/`.next` committed; archive content excluded from the prototype.
 - [ ] This document updated with decisions: repository visibility position, content-scrub list, and any deferred items.
 - [ ] Tests/quality gates run on the changed app and results recorded honestly (including pre-existing failures).
-- [ ] Branch, commit, and PR opened; not merged; no changes to `main` beyond the merge.
+- [ ] Phase 1 branch `feat/sarwanlabs-stitch` is isolated and uncommitted; no commit/PR/merge; no changes to `main` beyond the merged PR #3.

 **Not in this milestone:** the full nine phases, PWA, calendar/Telegram integrations, database migrations, or deployment.

@@ -190,4 +190,14 @@ Rules: one phase per PR where possible; no deployment/domain/VPS without explici

 The portfolio direction was corrected: `lab-hub` must not be reused or extended. The SarwanLabs build is fresh at `04-portfolio/sarwanlabs/` with its own design system, information architecture, and page set (home, about, experience, projects, architecture, writing, resume, contact). `lab-hub` was retired and moved outside the public repository to a secure backup. Sections 1.3 and 4 describe the pre-correction state; the "reuse the app skeleton" consequence is withdrawn.

-Verification at build time: `npm run build` passes (17 routes), all routes return 200, no horizontal overflow at 1280/390, no broken images, all tap targets ≥44px, and no confidential strings in the new app. The prototype is static-first (no database); dynamic behavior is deferred.
+Verification at build time: `npm run build` passes with 12 route modules and all dynamic detail outputs; `/systems-lab`, `/case-studies`, `/projects`, and all project/case-study detail routes return 200; no horizontal overflow at 1280/390; no broken images; all tap targets ≥44px; privacy gate clean; 15/15 tests pass. The prototype is static-first (no database); animations, interactive lab topology, case-study playback, contact backend, new content, deployment, commits, PRs, and `main` changes are deferred.
+
+---
+
+## 11. Phase 1 implementation addendum (2026-12-27)
+
+- Worktree: `../sarwanlabs-stitch` at `8460eb792cf91ef28b28a369eb1724ad760707f4`; branch `feat/sarwanlabs-stitch`; uncommitted. The existing `feat/integration-api` worktree was not modified.
+- File scope includes `app/globals.css`, `app/layout.tsx`, shared header/footer, new `app/systems-lab/page.tsx`, new `app/case-studies/page.tsx` + `app/case-studies/[slug]/page.tsx`, shared `CaseStudiesIndex`/`ProjectDetail`, compatibility wrappers for `app/projects/page.tsx` and `app/projects/[slug]/page.tsx`, navigation/content tests, privacy test, CI workflow, and documentation/privacy files.
+- Privacy: private backup at `C:/Users/sar1s/Documents/MyWork/sarwanlabs-private-backup/2026-12-27/`; public worktree removed the root/public resume PDFs, `proj-*` client images, and the Shiplink case-study markdown. `scripts/check-privacy.sh` adds PDF text extraction, filename scanning, and image metadata review. No history rewrite, deployment, commit, PR, or `main` change.
+- Verification: 15/15 tests; typecheck/build pass; static export includes 12 route modules and all dynamic detail outputs; `out/resume.pdf` intentionally absent. Automated browser checks: 174 assertions, 0 failures, 0 console/page errors across 12 routes at 1280/390 plus reduced-motion/focus checks. Screenshots and `docs/phase1/screenshots/checklist.md` are in the worktree. Pixel-level visual review remains unavailable in this environment; the checklist is DOM/layout-based and screenshots are provided for human review.
+- Remaining risk: historical Git exposure remains; the public history still contains earlier blobs. That requires a separate founder decision and is not fixed by this uncommitted worktree.
diff --git a/docs/phase0/PR3_REVIEW_REPORT.md b/docs/phase0/PR3_REVIEW_REPORT.md
index 796469a..180b408 100644
--- a/docs/phase0/PR3_REVIEW_REPORT.md
+++ b/docs/phase0/PR3_REVIEW_REPORT.md
@@ -1,14 +1,14 @@
 # PR #3 Review and Remediation Report

 - **PR:** #3 — `docs/phase0-audit-and-spec`
-- **Review date:** 2026-12-27
-- **Status:** OPEN, **not merged**; `main` untouched
-- **Implementation commit:** `1be5156` (this report is a follow-up commit)
+- **Review date:** 2026-12-27 (status corrected 2026-12-27)
+- **Status:** MERGED `2026-12-26T20:53:19Z`; merge commit `8460eb792cf91ef28b28a369eb1724ad760707f4`; base `main`. Local `main` is stale at `0cd3e9f`; local PR branch head is `e92bc697423000433f25e3a1e2fb378288f10246`. CI checks `app` and `guard` passed on the PR and merged-push runs.
+- **Implementation commit:** `1be5156` (pre-merge head work); merge commit `8460eb7`.

 ## 1. Files changed and why

 - `README.md` — rewritten as a clean public introduction; removed career strategy, notice-period details, fallback-track status, compensation references, and private paths.
-- `04-portfolio/PORTFOLIO_REDESIGN_SPEC.md` — replaced the retired two-page/`/demos`/B1-referenced spec with the current nine-route IA, design system, content model, static-first deployment, and verification.
+- `04-portfolio/PORTFOLIO_REDESIGN_SPEC.md` — replaced the retired two-page/`/demos`/B1-referenced spec with the current nine-route IA (Phase 1 adds `/systems-lab`, `/case-studies`, and `/case-studies/[slug]` for 12 route modules), design system, content model, static-first deployment, and verification.
 - `docs/phase0/AUDIT_AND_SPEC.md` — marked the repository map as an as-of audit snapshot, added a post-correction map, labeled `lab-hub` historical/retired, documented `sarwanlabs` routes, and removed former employer/client names.
 - `docs/phase0/SCRUB_LOG.md` — removed names from entries, clarified the raw reference folder is outside the repo, and updated verification wording.
 - `scripts/check-no-confidential-content.sh` — rewritten without directory allowlists; scans the public surface plus `00-control` and `docs/phase0`, with optional path arguments for tests.
@@ -41,7 +41,7 @@ Evidence gathered:
 2. History rewrite (`git filter-repo`/replace-refs) + force-push + contact forks/clones; destructive, does not affect clones/forks already made, and requires explicit approval.
 3. Change visibility/private repository; requires approval and has public-portfolio consequences.

-**Merge blocker:** yes for full confidentiality — the historical exposure remains. This PR does not add new confidential content (guard clean), and the exposure is pre-existing. Do not merge until the founder chooses an option; this report makes no destructive changes.
+**Merge blocker:** historical confidentiality remains an unresolved founder decision. PR #3 merged on 2026-12-26 before this reconciliation; this report does not represent that merge as a confidentiality resolution. The merge itself did not add new confidential content (the working guard was clean), and no history rewrite, visibility change, or deployment was made.

 ## 4. Project provenance classification

@@ -62,36 +62,34 @@ Removed/revised wording such as “measured under a parallel spike”, “demons

 ## 6. Documentation corrections

-- `AUDIT_AND_SPEC.md`: as-of snapshot label, post-correction repository map, `lab-hub` marked retired/historical, `sarwanlabs` routes listed (9 page routes), former names removed.
-- `PORTFOLIO_REDESIGN_SPEC.md`: current IA, design system, content model, static-first hosting, verification, non-goals; removed B1 references, `/demos`, two-page assumptions, and retired paths.
+- `AUDIT_AND_SPEC.md`: as-of snapshot label, post-correction repository map, `lab-hub` marked retired/historical, `sarwanlabs` routes listed (9 existing route modules; 12 after Phase 1 adds `/systems-lab`, `/case-studies`, and `/case-studies/[slug]`), former names removed.
+- `PORTFOLIO_REDESIGN_SPEC.md`: current dark Stitch IA, design system, content model, static-first hosting, privacy gate, verification, non-goals; removed B1 references, `/demos`, two-page assumptions, and retired paths.
 - `README.md`: public-only introduction, run instructions, confidentiality rules, boundaries.
 - `SCRUB_LOG.md`: anonymized entries, raw folder outside the repo, verification wording.

 ## 7. Static export / hosting decision

-Static export is appropriate: no server-only features, no dynamic routes, no database. `next.config.mjs` sets `output: "export"` and `trailingSlash: true`; build writes `out/`. Verified outputs include `out/index.html`, `out/about/index.html`, `out/experience/index.html`, `out/projects/index.html`, `out/projects/concurrent-seat-booking/index.html`, `out/architecture/index.html`, `out/writing/index.html`, `out/resume/index.html`, `out/contact/index.html`, and `out/resume.pdf`.
+Static export is appropriate: no server-only features, no dynamic routes requiring a server, no database. `next.config.mjs` sets `output: "export"` and `trailingSlash: true`; build writes `out/`. The Phase 1 build adds `/systems-lab`, `/case-studies`, and `/case-studies/[slug]`; `/projects` and `/projects/[slug]` remain as shared-component wrappers. The PDF was removed/quarantined from the public surface before the build; `out/resume.pdf` is intentionally absent.

 Intended hosting remains S3 + CloudFront per `00-control/AWS_PLATFORM_BASELINE.md`; no deployment, domain purchase, or serverless function was added. Local preview: `npm run build` then `npm run start` (`npx serve out`).

 ## 8. Verification (local, actually run)

-- `bash scripts/check-no-confidential-content.sh` → clean.
+- `bash scripts/check-privacy.sh` → clean (text guard, PDF extraction when present, filename scan, image metadata review).
 - `npm run typecheck` → pass.
-- `npm run test` → 9/9 passing (content integrity, navigation, invalid slug, guard positive/negative/multi-path).
-- `npm run build` → pass; static export contains all nine page outputs plus the PDF.
-- PDF metadata: Title (Sarwan Singh / lead role), Creator (HeadlessChrome), Producer (Skia), dates 2026-11-06; no private filesystem paths or client names in metadata. PDF is copied to `out/resume.pdf`.
-
-The new CI workflow has not yet been observed running on GitHub Actions; the local commands above are the equivalent checks. CI must be green before merge.
+- `npm run test` → 15/15 passing (content integrity, navigation, invalid slug, guard positive/negative/multi-path, privacy filename/text fixtures).
+- `npm run build` → pass; static export includes `/systems-lab`, `/case-studies`, all six `/case-studies/[slug]` outputs, `/projects`, `/projects/[slug]`, and no `out/resume.pdf`.
+- PDF metadata was clean for paths/private names, but PDF text contains confidential employer/client names. The PDF is therefore quarantined; metadata checks are not a privacy guarantee. The privacy gate now extracts PDF text and scans filenames.

 ## 9. Remaining risks and merge blockers

 1. **Historical Git exposure** — material confidentiality blocker; requires a founder decision (accept, rewrite, or visibility change). Not fixed by this PR.
-2. **GitHub Actions** — workflow added but not yet confirmed green in CI; run it before merge.
-3. Resume content itself was not edited; metadata was checked and contains no private paths. If the resume text contains employer/client names, that is a separate content decision.
+2. **GitHub Actions** — PR #3 checks `app` and `guard` were green; the new Phase 1 workflow changes are uncommitted and have not been pushed/observed on GitHub yet.
+3. The resume PDF was removed/quarantined from the public worktree and backed up privately outside the repository. PDF text extraction is now part of the privacy gate. The current public history still contains the earlier PDF blob; no history rewrite was performed.
 4. `04-portfolio/_archive` and the raw reference folder exist only outside the repo now; any local copy outside the backup is out of scope.

 ## 10. Final commit and PR status

-- Implementation commit: `1be5156`.
-- This report is a follow-up commit on the same branch.
-- PR #3: **OPEN, not merged**; `main` untouched; no history rewrite, visibility change, or deployment.
+- PR #3 is MERGED. Merge commit: `8460eb792cf91ef28b28a369eb1724ad760707f4`; local PR head: `e92bc697423000433f25e3a1e2fb378288f10246`; local `main` is stale at `0cd3e9f`.
+- This report is a historical review artifact; it has been corrected for the merge/CI/status facts above. It is not a confidentiality resolution.
+- Phase 1 work is isolated in a separate worktree `feat/sarwanlabs-stitch` based on `8460eb7`; it is uncommitted and has no PR, merge, or `main` change.
diff --git a/docs/phase0/SCRUB_LOG.md b/docs/phase0/SCRUB_LOG.md
index 89506ff..bf07600 100644
--- a/docs/phase0/SCRUB_LOG.md
+++ b/docs/phase0/SCRUB_LOG.md
@@ -12,6 +12,14 @@ Local copies were moved (not deleted) to:
 - `lab-hub/DAILY_JOURNAL.md` — 1,051-line private journal
 - `internal-track-accelerator/` — quarantined study app (source only; `node_modules`/`/.next` not moved)

+Phase 1 privacy backup outside the repository:
+
+`C:/Users/sar1s/Documents/MyWork/sarwanlabs-private-backup/2026-12-27/`
+
+- `resume.pdf` and `Sarwan_Singh_Software_Architect_Resume.pdf` (identical 475,193-byte PDFs)
+- Four legacy client-named project images (private manifest `C:/Users/sar1s/Documents/MyWork/sarwanlabs-private-backup/2026-12-27/MANIFEST.txt`)
+- The Shiplink case-study markdown
+
 ## Removed from the public tree

 | Path | Reason |
@@ -31,6 +39,9 @@ Local copies were moved (not deleted) to:
 | `04-portfolio/lab-hub/content/DAILY_JOURNAL.md` | Private journal copied from `lifeos-hq` |
 | `apps/internal-track-accelerator/` | Quarantined study app containing client/SAD-style content; not needed by the public portfolio or EngineeringOS |
 | `04-portfolio/_archive/legacy-static/` | Old portfolio archive with employer/client names in its bio and project entries |
+| Root/public resume PDFs | Confidential employer/client text; removed from public worktree after private backup; `/resume` no longer links the public PDF |
+| Four legacy client-named project images | Client-named legacy images; removed from public worktree after private backup; not linked |
+| Shiplink case-study markdown | Internal/client case-study markdown; removed from public worktree after private backup; not linked |

 ## Redacted (file kept)

@@ -49,7 +60,8 @@ Local copies were moved (not deleted) to:
 ## Verification

 - `git grep` for the configured confidential terms across tracked public paths: expected zero. The audit/spec and scrub log record the finding without names; the raw reference folder is untracked, git-ignored, and kept outside the repository.
-- A CI/pre-commit guard now blocks new matches in `04-portfolio`, `apps`, `03-projects/EngineeringOS/src`, and `README.md`.
+- `bash scripts/check-privacy.sh` → clean. The privacy gate adds PDF text extraction with `pdftotext`, filename scanning for confidential/legacy names, and image metadata review (`file`) plus a manual image-content/EXIF/screenshot review requirement.
+- CI runs the privacy gate and installs `poppler-utils` for PDF text extraction. Git history is not rewritten.

 ## What this does not do

```

## 5. New untracked implementation files and contents

The following are new untracked implementation/privacy files. `docs/phase1/` is the existing review capture set; `review-output/` is this review package; both are excluded from the implementation diff.

### `04-portfolio/sarwanlabs/app/case-studies/[slug]/page.tsx`

```text
import ProjectDetail, { generateStaticParams } from "@/components/case-studies/ProjectDetail";

export { generateStaticParams };

export default function CaseStudyDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return <ProjectDetail params={params} indexHref="/case-studies" indexLabel="Case studies" />;
}```

### `04-portfolio/sarwanlabs/app/case-studies/page.tsx`

```text
import CaseStudiesIndex from "@/components/case-studies/CaseStudiesIndex";

export default function CaseStudies() {
  return <CaseStudiesIndex variant="case-studies" indexHref="/case-studies" />;
}```

### `04-portfolio/sarwanlabs/app/systems-lab/page.tsx`

```text
import Link from "next/link";
import ArchitectureMethod from "@/components/architecture-method";

export default function SystemsLab() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="index">Systems Lab</p>
          <h1>A method for designing systems, not a simulator.</h1>
          <p className="lede">
            This is an honest architecture-method landing page. It describes how I scope,
            constrain, model, and verify a system. It is not an interactive topology, a mode
            selector, a fault injector, or a simulation, and it makes no performance claims.
          </p>
          <div className="actions">
            <Link className="btn" href="/architecture">
              Read the full method
            </Link>
            <Link className="btn alt" href="/case-studies">
              See case studies
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="split">
            <div>
              <p className="index">What this is</p>
              <h2>A method and a reading path</h2>
              <p>
                The method is deliberately explicit: requirements, constraints, the data and API
                model, components, failure handling, trade-offs, and verification. Case studies
                follow the same path so a reader can challenge the decisions rather than trust a
                picture.
              </p>
            </div>
            <div>
              <p className="index">What this is not</p>
              <h2>No fake interactivity</h2>
              <p>
                There is no live topology editor, queue simulation, failure injection, or measured
                benchmark here. Any future lab interface will be labelled as a design exploration
                and will separate its controls, assumptions, and evidence from real results.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="index">Method</p>
              <h2>Seven steps, in order</h2>
            </div>
          </div>
          <ArchitectureMethod />
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="split">
            <div>
              <p className="index">Rules</p>
              <h2>What I will not publish</h2>
              <p>
                Original or rebuilt scenarios only. No client names, internal documents, invented
                metrics, or production claims. Projections are labelled as projections. Unverified
                claims stay out.
              </p>
              <ul className="stack">
                <li>Original scenarios only</li>
                <li>No invented metrics</li>
                <li>Assumptions labelled</li>
                <li>Rejected options recorded</li>
              </ul>
            </div>
            <div>
              <p className="index">Evidence</p>
              <h2>Every record states its limit</h2>
              <p>
                Projects carry provenance and an explicit evidence note. The current records are
                design exercises or reconstructed educational scenarios; none claims deployment,
                tests, or measured results.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="index">Next</p>
          <h2>See the method applied</h2>
          <p>
            Case studies show the path from problem to evidence, including the parts that were
            simpler than expected. The compatibility project routes remain available.
          </p>
          <div className="actions">
            <Link className="btn" href="/case-studies">
              Case studies
            </Link>
            <Link className="btn alt" href="/projects">
              Projects (compatibility)
            </Link>
            <Link className="btn alt" href="/about">
              About
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}```

### `04-portfolio/sarwanlabs/components/architecture-method.tsx`

```text
export const architectureMethod = [
  "Requirements and scope — separate must-haves from nice-to-haves before drawing anything.",
  "Capacity and constraints — scale, latency, budget, deadlines, and the team that will operate it.",
  "Data and API model — the invariants that must hold, and the contracts that protect them.",
  "Components and selection — the simplest option that fits; justify anything exotic.",
  "Failure handling — retries, queues, dead letters, recovery, and who is paged.",
  "Trade-offs and ADRs — what we give up, why, and which alternative was rejected.",
  "Verification — a test, a load run, or a measurable check that would catch a bad decision.",
];

export default function ArchitectureMethod() {
  return (
    <ol className="method">
      {architectureMethod.map((item, index) => (
        <li key={item}>
          <div>
            <strong>Step {index + 1}</strong>
            <p>{item}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}```

### `04-portfolio/sarwanlabs/components/case-studies/CaseStudiesIndex.tsx`

```text
import Link from "next/link";
import { projects } from "@/lib/content";

type Variant = "case-studies" | "projects";

export default function CaseStudiesIndex({
  variant = "case-studies",
  indexHref,
}: {
  variant?: Variant;
  indexHref: string;
}) {
  const baseHref = variant === "projects" ? "/projects" : "/case-studies";
  const heading =
    variant === "projects"
      ? "Projects, with the reasoning left in."
      : "Case studies, with the reasoning left in.";
  const kicker = variant === "projects" ? "Work" : "Case studies";
  const indexLabel = variant === "projects" ? "Projects" : "Case studies";
  const featured = projects.filter((project) => project.featured);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="index">{kicker}</p>
          <h1>{heading}</h1>
          <p className="lede">
            Six design exercises and reconstructed scenarios. Each one states what it covers and
            what evidence it does not have. No production deployments or measured results are
            claimed. The three featured records are the currently validated featured set; all
            six remain accessible.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="index">Featured</p>
              <h2>Three currently validated</h2>
            </div>
            <span className="index">03</span>
          </div>
          <div className="rows">
            {featured.map((project, index) => (
              <Link className="row" key={project.slug} href={`${baseHref}/${project.slug}`}>
                <span className="idx">{String(index + 1).padStart(2, "0")}</span>
                <span className="title">{project.title}</span>
                <span className="meta">
                  {project.year} · {project.evidence}
                </span>
                <span className="arr">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="index">Index</p>
              <h2>All six</h2>
            </div>
            <span className="index">06</span>
          </div>
          <div className="rows">
            {projects.map((project, index) => (
              <Link className="row" key={project.slug} href={`${baseHref}/${project.slug}`}>
                <span className="idx">{String(index + 1).padStart(2, "0")}</span>
                <span className="title">{project.title}</span>
                <span className="meta">
                  {project.year} · {project.evidence}
                </span>
                <span className="arr">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}```

### `04-portfolio/sarwanlabs/components/case-studies/ProjectDetail.tsx`

```text
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSlugs, getProject } from "@/lib/content";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default async function ProjectDetail({
  params,
  indexHref,
  indexLabel,
}: {
  params: Promise<{ slug: string }>;
  indexHref: string;
  indexLabel: string;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="index">
            <Link href={indexHref}>{indexLabel}</Link> / {project.evidence}
          </p>
          <h1>{project.title}</h1>
          <p className="lede">{project.summary}</p>
          <p className="index">
            {project.year} · {project.stack.join(" · ")} · {project.evidence}
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="split">
            <div>
              <p className="index">Problem</p>
              <h2>What has to be true</h2>
              <p className="prose">{project.problem}</p>
            </div>
            <div>
              <p className="index">Approach</p>
              <h2>How it was modelled</h2>
              <p className="prose">{project.approach}</p>
            </div>
          </div>

          <div className="evidence">
            <strong>{project.evidence}</strong>
            <p>{project.evidenceNote}</p>
            <p className="evidence-provenance">{project.provenance}</p>
          </div>

          <div style={{ marginTop: 48 }}>
            <p className="index">Design choices</p>
            <h2>What the exercise covers</h2>
            <ul className="stack" style={{ marginTop: 16 }}>
              {project.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </div>

          <div className="actions" style={{ marginTop: 40 }}>
            <Link className="btn alt" href="/architecture">
              How I approach systems
            </Link>
            <Link className="btn alt" href={indexHref}>
              All {indexLabel.toLowerCase()}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}```

### `04-portfolio/sarwanlabs/tests/privacy.test.ts`

```text
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const privacy = fileURLToPath(
  new URL("../../../scripts/check-privacy.sh", import.meta.url),
);

function scan(files: Record<string, string>) {
  const dir = mkdtempSync(join(tmpdir(), "privacy-"));
  for (const [name, content] of Object.entries(files)) {
    writeFileSync(join(dir, name), content);
  }
  return spawnSync("bash", [privacy, dir], { encoding: "utf8" });
}

describe("privacy gate", () => {
  it("passes clean text and images", () => {
    const result = scan({
      "clean.txt": "A clean portfolio page.\n",
      "portrait.png": "not-a-real-png",
    });
    expect(result.status).toBe(0);
  });

  it("fails on a legacy client image filename", () => {
    const result = scan({
      ["proj-" + "co" + "x" + ".png"]: "not-a-real-png\n",
    });
    expect(result.status).toBe(1);
    expect(result.stderr).toMatch(/Privacy gate/);
  });

  it("fails on confidential text", () => {
    const result = scan({
      "bad.txt": "This mentions E" + "PAM.\n",
    });
    expect(result.status).toBe(1);
  });
});```

### `docs/phase0/PRIVACY_GATE.md`

```text
# Privacy Gate — Phase 1

Purpose: keep confidential employer/client/internal material out of the public portfolio surface without rewriting Git history.

## Preserved private backup

Before removal from the Phase 1 worktree, these files were copied outside the repository to:

`C:/Users/sar1s/Documents/MyWork/sarwanlabs-private-backup/2026-12-27/`

- `resume.pdf` and `Sarwan_Singh_Software_Architect_Resume.pdf` (identical 475,193-byte PDFs)
- Four legacy client-named project images (private manifest `C:/Users/sar1s/Documents/MyWork/sarwanlabs-private-backup/2026-12-27/MANIFEST.txt`)
- The Shiplink case-study markdown

The backup is not linked and is not part of the public worktree. It must remain privately controlled.

## Exact public-path files removed/quarantined

- The root/public resume PDFs
- Four legacy client-named project images (private manifest `C:/Users/sar1s/Documents/MyWork/sarwanlabs-private-backup/2026-12-27/MANIFEST.txt`)
- The Shiplink case-study markdown

The `/resume` page no longer links a PDF. It offers a CV on request through the contact page. The contact page keeps GitHub only; domain, email, and LinkedIn links remain disabled until independently verified.

## Process

`scripts/check-privacy.sh` runs:

1. The existing text guard for confidential terms across public paths.
2. PDF text extraction with `pdftotext` when a public PDF is present. If a PDF exists and `pdftotext` is unavailable, CI/local checks fail rather than skipping the check. CI installs `poppler-utils`.
3. Filename scanning for confidential/legacy names across public paths.
4. Image metadata review with `file` for every public image, followed by a human review of content, screenshots, EXIF, and embedded text. Automated metadata is not a substitute for human image review.
5. Fails on any confidential text or filename; prints image metadata for manual review.

Run from the repository root:

```bash
bash scripts/check-privacy.sh
```

The script defaults to the public surface; explicit path arguments are supported for focused tests.

## CI

The `sarwanlabs-ci` guard job installs `poppler-utils` and runs `scripts/check-privacy.sh`. The app job checks static exports and no longer requires `out/resume.pdf`.

## History and links

- Git history is not rewritten. The public history still contains earlier blobs, including the old PDF; that is a separate founder decision.
- No domain, email, or LinkedIn link is published until independently verified.
- The current contact path is GitHub only.

## Manual image checklist

For every public image:

- [ ] No employer/client names, internal dashboards, screenshots, or document content.
- [ ] No EXIF GPS/device/serial data or embedded text.
- [ ] No confidential or personal data.
- [ ] Filename is generic and non-identifying.
- [ ] Alt text is accurate and does not assert unmeasured outcomes.```

### `scripts/check-privacy.sh`

```text
#!/usr/bin/env bash
# Privacy gate: text guard, PDF text extraction, filename scan, and image review.
# Usage: check-privacy.sh [path ...]
# With no arguments, scans the public surface. History is not rewritten.
set -euo pipefail

PATTERN='cox automotive|cox|epam|going green|niyo|mediaagility|b1-raw-references'
FILENAME_RE='(cox automotive|cox|epam|going green|niyo|mediaagility|b1-raw-references)'
SCRIPT_DIR=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
REPO_ROOT=$(cd -- "$SCRIPT_DIR/.." && pwd)
DEFAULT_PATHS=("$REPO_ROOT/README.md" "$REPO_ROOT/00-control" "$REPO_ROOT/04-portfolio" "$REPO_ROOT/apps" "$REPO_ROOT/03-projects/EngineeringOS/src" "$REPO_ROOT/docs/phase0")
SCAN_PATHS=("$@")
if [ ${#SCAN_PATHS[@]} -eq 0 ]; then
  SCAN_PATHS=("${DEFAULT_PATHS[@]}")
fi

find_files() {
  find "${SCAN_PATHS[@]}" \
    -type f \
    ! -path '*/node_modules/*' \
    ! -path '*/.next/*' \
    ! -path '*/out/*' \
    ! -path '*/.git/*' \
    -print0 2>/dev/null
}

filename_hits=$(
  while IFS= read -r -d '' file; do
    base=$(basename "$file")
    if printf '%s\n' "$base" | grep -Eiq "$FILENAME_RE"; then
      printf '%s\n' "$file"
    fi
  done < <(find_files)
)

if [ -n "$filename_hits" ]; then
  echo "Privacy gate: confidential/legacy filename found:" >&2
  printf '%s\n' "$filename_hits" >&2
  exit 1
fi

pdf_files=()
while IFS= read -r -d '' file; do
  case "${file,,}" in
    *.pdf) pdf_files+=("$file") ;;
  esac
done < <(find_files)

if [ ${#pdf_files[@]} -gt 0 ]; then
  if ! command -v pdftotext >/dev/null 2>&1; then
    echo "Privacy gate: pdftotext is required for PDF text extraction (install poppler-utils)." >&2
    exit 1
  fi
  for pdf in "${pdf_files[@]}"; do
    text=$(pdftotext "$pdf" - 2>/dev/null || true)
    hits=$(printf '%s\n' "$text" | grep -IniE "$PATTERN" || true)
    if [ -n "$hits" ]; then
      echo "Privacy gate: confidential text found in PDF: $pdf" >&2
      printf '%s\n' "$hits" >&2
      exit 1
    fi
  done
fi

image_files=()
while IFS= read -r -d '' file; do
  case "${file,,}" in
    *.png|*.jpg|*.jpeg|*.gif|*.webp|*.svg|*.avif) image_files+=("$file") ;;
  esac
done < <(find_files)

if [ ${#image_files[@]} -gt 0 ]; then
  echo "Privacy gate: image files found. Review each for names, screenshots, EXIF, and embedded text."
  for image in "${image_files[@]}"; do
    file "$image"
  done
fi

bash "$SCRIPT_DIR/check-no-confidential-content.sh" "${SCAN_PATHS[@]}"
echo "Privacy gate: clean"```
