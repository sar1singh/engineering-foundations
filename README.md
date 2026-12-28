# Engineering Foundations

A working repository for software architecture, backend engineering, and cloud/AI systems. It contains **EngineeringOS**, a learning and career-readiness application, and **SarwanLabs**, a static-first engineering portfolio.

## What's here

- **EngineeringOS** — `03-projects/EngineeringOS`: curriculum, progress, interview practice, quality gates, and an optional solution-architect track.
- **SarwanLabs** — `04-portfolio/sarwanlabs`: a static-first portfolio (Next.js App Router, static export) with home, about, experience, projects, project details, architecture, writing, resume, contact, Systems Lab, Case Studies, and case-study details.
- **`00-control/`** — control docs, cheat sheets, and the Phase 0 audit/specification.
- **`02-practice/`** — exercises and drills. **`01-learning/`** — notes.
- **`apps/bootstrap/`** — AWS bootstrap assets.

## Run the portfolio locally

```bash
cd 04-portfolio/sarwanlabs
npm ci
npm run dev      # http://localhost:3000
npm run build    # static export to out/
npm run start    # preview the export (npx serve out)
```

The portfolio is static-first: no database, authentication, CMS, or dynamic backend.

## Public confidentiality rules

- Do not publish current or former employer/client names, internal documents, proprietary schemas, internal metrics, or confidential cases.
- Portfolio projects are original synthetic scenarios or reconstructed educational exercises. None claims production delivery, measured results, or a live deployment.
- The resume PDF, legacy `proj-*` client images, and Shiplink case-study markdown are not publicly linked. The private backup is outside the repository. PDF text extraction, filename scanning, and image metadata review are part of the privacy gate.
- Domain, email, and LinkedIn links remain disabled until independently verified. The current public contact path is GitHub only.
- The repository is public and assume anything committed can be read indefinitely. A CI guard fails builds when known confidential terms appear in public paths. Git history is not rewritten.

## Repository boundaries

- EngineeringOS is the main product; SarwanLabs is a separate static app.
- The internal-track study app and raw B1 reference material are not part of the public surface.
- No deployment, domain purchase, or database migration is included by default.

## Documentation

- `docs/phase0/AUDIT_AND_SPEC.md` — Phase 0 audit, target architecture, backlog, and definition of done.
- `docs/phase0/SCRUB_LOG.md` — recorded confidentiality removals.
