# Personal Portfolio & Domain Redesign Specification

> **Location:** `engineering-foundations/04-portfolio/`
> **Updated:** 2026-12-27
> **Status:** Phase 1 foundation implemented in an isolated, uncommitted worktree. PR #3 is merged. No commit, PR, merge, or `main` change has been made.
> **Owner:** Sarwan Singh
> **Hosting:** S3 + CloudFront per `00-control/AWS_PLATFORM_BASELINE.md`; no deployment or domain purchase included.

---

## 1. Design direction

The latest Stitch HTML/CSS is the visual source of truth. The prior light editorial specification is retired.

- **Palette:** graphite `#0B0B0E`, surface `#111216`, surface-bright `#23262F`, text `#F4F1EA`, muted `#A7A49E`, cobalt `#2F54EB`, accent `#6E8EFF`, amber `#F59E0B`, outline `#262932`.
- **Typography:** Inter for headings/body/UI, JetBrains Mono for labels/indices. Stitch scale: display `72/74/-2.4/700` desktop, `34/38/-1.0/700` mobile; body `14/1.55`.
- **Layout:** 1280px desktop container, 390px mobile reference; 24–32px desktop / 16–20px mobile gutters; 64–96px section rhythm; 12-column-compatible grids collapse to one column at 900px and 760px.
- **Components:** shared header/footer, primary CTA, row/index lists, evidence blocks, method lists, dark cards/borders. No gradients, glassmorphism, or dashboard-card grids.
- **Motion:** restrained hover/transition only; `prefers-reduced-motion` disables smooth scrolling and shortens animations/transitions. The Systems Lab is not interactive.
- **Accessibility:** visible focus, skip link, 44px minimum targets, labeled mobile menu with Escape-to-close, semantic nav labels, no keyboard traps in the Phase 1 shell.

## 2. Information architecture

Twelve route modules; nine existing route modules plus three new ones:

1. `/` — home
2. `/about`
3. `/experience`
4. `/projects`
5. `/projects/[slug]` — compatibility detail
6. `/architecture`
7. `/writing`
8. `/resume`
9. `/contact`
10. `/systems-lab` — honest architecture-method landing
11. `/case-studies` — canonical case-study index
12. `/case-studies/[slug]` — canonical case-study detail

`/projects` and `/projects/[slug]` remain real 200 routes using shared components/thin wrappers. `/case-studies` and `/case-studies/[slug]` use the same content components and data. There is no separate project data source and no duplicated project content.

The Systems Lab is an architecture-method landing page: what it is, what it is not, the seven-step method, publication rules, and links. It has no topology editor, mode selector, fault injection, queue simulation, or performance claims.

## 3. Content and featured records

- Six project records are preserved in `lib/content.ts`.
- The three currently validated featured records are retained: `concurrent-seat-booking`, `outbox-resilience-observability`, and `governed-rag-llm-gateway`.
- The three Stitch case-study titles are not forced onto existing projects. The index uses current project titles and the current featured flag; the Stitch study descriptions remain design/illustrative references.
- All records carry provenance and `evidence: "Design only"`; no implementation evidence, production results, metrics, or experience are invented.
- Future independent architecture exercises must be labelled as design explorations, not professional project experience.

## 4. Privacy and public artifacts

The following exact public-path artifacts were removed/quarantined from the Phase 1 worktree after a private backup was preserved outside the repository:

- The root/public resume PDFs
- Four legacy client-named project images (private manifest `C:/Users/sar1s/Documents/MyWork/sarwanlabs-private-backup/2026-12-27/MANIFEST.txt`)
- The Shiplink case-study markdown

The private backup is outside the repository and is not linked. The `/resume` page no longer links a PDF; it offers a CV on request through the contact page. The contact page keeps GitHub only; domain, email, and LinkedIn links remain disabled until independently verified.

Privacy process:

- Text guard over public paths.
- PDF text extraction with `pdftotext` when PDFs are present; missing extractor fails CI.
- Filename scan for confidential/legacy names across public paths.
- Image metadata review via `file` and a manual image-content/EXIF/screenshot review. Automated image review is not a substitute for human review.
- CI runs the privacy gate; the old text-only guard remains available.
- Git history is not rewritten. The public history still contains earlier blobs; that is a separate founder decision.

The private backup path used for this worktree is `C:/Users/sar1s/Documents/MyWork/sarwanlabs-private-backup/2026-12-27/`.

## 5. Assets, links, and verification

- Current app assets: no project imagery is required for Phase 1. Legacy `proj-*` images and Shiplink documentation are not linked and are removed from the public worktree.
- GitHub `sar1singh` is verified. The current GitHub link is valid.
- `hello@sarwanlabs.dev`, `sarwanlabs.dev`, and the LinkedIn URL are not verified or published. The Stitch contact placeholders are not wired.
- `out/resume.pdf` is intentionally absent. The build does not depend on a public PDF.
- Stitch design assets were inspected as HTML/CSS/JS; no component sticker sheets were available. Visual review remains recommended because the environment could not perform pixel-level image analysis; automated DOM/layout checks pass.

## 6. Phase 1 scope and non-goals

Implemented:

- Documentation reconciliation and this spec.
- Dark tokens/typography and shared header/footer/responsive navigation.
- Accessibility/reduced-motion foundation, skip link, focus states, mobile menu.
- Real `/systems-lab`, `/case-studies`, and `/case-studies/[slug]`; `/projects` and `/projects/[slug]` wrappers/shared components.
- Navigation/content/privacy tests; static-export CI coverage; privacy gate.
- PDF/legacy-artifact removal/quarantine from the public worktree.

Not implemented in Phase 1:

- Animations, hero canvas/parallax, interactive lab topology, case-study sequence/fault playback, contact backend.
- New case-study content, new project records, or Stitch title forcing.
- PDF replacement/redaction (the PDF is removed/quarantined; a replacement, if any, is a separate decision).
- Deployment, domain purchase, or serverless functions.
- Commits, PRs, merges, or `main` changes.
