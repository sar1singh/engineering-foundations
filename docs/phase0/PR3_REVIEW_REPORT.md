# PR #3 Review and Remediation Report

- **PR:** #3 — `docs/phase0-audit-and-spec`
- **Review date:** 2026-12-27 (status corrected 2026-12-27)
- **Status:** MERGED `2026-12-26T20:53:19Z`; merge commit `8460eb792cf91ef28b28a369eb1724ad760707f4`; base `main`. Local `main` is stale at `0cd3e9f`; local PR branch head is `e92bc697423000433f25e3a1e2fb378288f10246`. CI checks `app` and `guard` passed on the PR and merged-push runs.
- **Implementation commit:** `1be5156` (pre-merge head work); merge commit `8460eb7`.

## 1. Files changed and why

- `README.md` — rewritten as a clean public introduction; removed career strategy, notice-period details, fallback-track status, compensation references, and private paths.
- `04-portfolio/PORTFOLIO_REDESIGN_SPEC.md` — replaced the retired two-page/`/demos`/B1-referenced spec with the current nine-route IA (Phase 1 adds `/systems-lab`, `/case-studies`, and `/case-studies/[slug]` for 12 route modules), design system, content model, static-first deployment, and verification.
- `docs/phase0/AUDIT_AND_SPEC.md` — marked the repository map as an as-of audit snapshot, added a post-correction map, labeled `lab-hub` historical/retired, documented `sarwanlabs` routes, and removed former employer/client names.
- `docs/phase0/SCRUB_LOG.md` — removed names from entries, clarified the raw reference folder is outside the repo, and updated verification wording.
- `scripts/check-no-confidential-content.sh` — rewritten without directory allowlists; scans the public surface plus `00-control` and `docs/phase0`, with optional path arguments for tests.
- `04-portfolio/sarwanlabs/` — project content reframed with provenance/evidence, evidence blocks on detail pages, founder name on the home page, static export config, tests, and CI workflow.
- `.github/workflows/sarwanlabs-ci.yml` — new CI: `npm ci`, typecheck, tests, production build, static-export assertions, plus the confidentiality guard.
- `04-portfolio/sarwanlabs/lib/content.ts`, `app/projects/[slug]/page.tsx`, `app/page.tsx`, `app/projects/page.tsx`, `app/layout.tsx`, `app/globals.css` — evidence/provenance model, design-exercise framing, founder identity, and export-compatible static rendering.
- `04-portfolio/sarwanlabs/lib/navigation.ts` + tests, `lib/content.test.ts`, `tests/guard.test.ts` — navigation, content integrity, invalid slugs, and guard positive/negative tests.

Private material moved outside the public tree (untracked before the move): the raw reference folder (7 entries) and `04-portfolio/_archive/` (Astro project/build output). Both have **0 tracked files** and no history (`git log -- <path>` is empty). They are in the secure backup outside the repository.

## 2. Confidentiality findings and remediation

- **Findings:** the old README contained notice-period, fallback-track, compensation, and private-path details. The raw reference folder and `04-portfolio/_archive/` contained verbatim/internal material on disk but were untracked. `docs/phase0` named former employers/clients in findings.
- **Remediation:** README and spec rewritten; raw folder and archive moved outside the repo; audit/scrub wording anonymized; guard rewritten to scan all public paths (including `00-control` and `docs/phase0`) with **no blanket allowlist**; guard test fixtures construct forbidden terms at runtime so the tests themselves do not trip the guard.
- **Current local guard:** clean (verified).
- **Residual:** Git history still contains the terms (see §3). Working-tree cleanup does not remove history.

## 3. Historical Git exposure — assessment and approval gate

Evidence gathered:

- `git ls-files` on the raw reference folder → `0`; `git log --all -- <path>` → empty. The verbatim PDFs were never tracked.
- `git ls-files 04-portfolio/_archive | wc -l` → `0`; no history for that path.
- `git log --all -S"<former employer term>"` and `-S"<client term>"` return commits including `5ea79f7`, `c84c000`, `1b4599b`, `0cd3e9f`, `d244d80`, `d32cc3b`, `8dff622`, `5a05c4c` (commits whose diffs contain the terms, not necessarily every introduction).
- Public history is reachable by any clone/fork; `git show <commit>:<path>` can retrieve historical blobs.

**Remediation options (none executed):**

1. Accept the historical exposure with repository-visibility/NDA controls (a founder decision).
2. History rewrite (`git filter-repo`/replace-refs) + force-push + contact forks/clones; destructive, does not affect clones/forks already made, and requires explicit approval.
3. Change visibility/private repository; requires approval and has public-portfolio consequences.

**Merge blocker:** historical confidentiality remains an unresolved founder decision. PR #3 merged on 2026-12-26 before this reconciliation; this report does not represent that merge as a confidentiality resolution. The merge itself did not add new confidential content (the working guard was clean), and no history rewrite, visibility change, or deployment was made.

## 4. Project provenance classification

| Project | Classification | Evidence |
|---|---|---|
| Concurrent Seat Booking | Original synthetic scenario | Design only |
| Transactional Outbox and Observability | Original synthetic scenario | Design only |
| Governed RAG and LLM Gateway | Original synthetic scenario | Design only |
| Automotive Digital Retail | Reconstructed educational scenario | Design only |
| Wealth Platform: Service Boundaries | Reconstructed educational scenario | Design only |
| University Fee Collection | Reconstructed educational scenario | Design only |

None is classified as employer/client-based or unverified. No metrics, benchmarks, deployment claims, or implementation history are asserted. Each record carries `provenance`, `evidence: "Design only"`, and an evidence note; detail pages render an evidence block.

## 5. Unsupported claims removed or corrected

Removed/revised wording such as “measured under a parallel spike”, “demonstrated”, “exercised deliberately”, “authorization checked before retrieval”, and “evaluation cases implemented”. Replaced with design coverage (strategies, failure modes, boundaries, evaluation design). Project pages now say “Design choices / What the exercise covers” and display the evidence limit. A test rejects outcome claims containing measured/demonstrated/exercised/implemented/shipped/deployed/production.

## 6. Documentation corrections

- `AUDIT_AND_SPEC.md`: as-of snapshot label, post-correction repository map, `lab-hub` marked retired/historical, `sarwanlabs` routes listed (9 existing route modules; 12 after Phase 1 adds `/systems-lab`, `/case-studies`, and `/case-studies/[slug]`), former names removed.
- `PORTFOLIO_REDESIGN_SPEC.md`: current dark Stitch IA, design system, content model, static-first hosting, privacy gate, verification, non-goals; removed B1 references, `/demos`, two-page assumptions, and retired paths.
- `README.md`: public-only introduction, run instructions, confidentiality rules, boundaries.
- `SCRUB_LOG.md`: anonymized entries, raw folder outside the repo, verification wording.

## 7. Static export / hosting decision

Static export is appropriate: no server-only features, no dynamic routes requiring a server, no database. `next.config.mjs` sets `output: "export"` and `trailingSlash: true`; build writes `out/`. The Phase 1 build adds `/systems-lab`, `/case-studies`, and `/case-studies/[slug]`; `/projects` and `/projects/[slug]` remain as shared-component wrappers. The PDF was removed/quarantined from the public surface before the build; `out/resume.pdf` is intentionally absent.

Intended hosting remains S3 + CloudFront per `00-control/AWS_PLATFORM_BASELINE.md`; no deployment, domain purchase, or serverless function was added. Local preview: `npm run build` then `npm run start` (`npx serve out`).

## 8. Verification (local, actually run)

- `bash scripts/check-privacy.sh` → clean (text guard, PDF extraction when present, filename scan, image metadata review).
- `npm run typecheck` → pass.
- `npm run test` → 15/15 passing (content integrity, navigation, invalid slug, guard positive/negative/multi-path, privacy filename/text fixtures).
- `npm run build` → pass; static export includes `/systems-lab`, `/case-studies`, all six `/case-studies/[slug]` outputs, `/projects`, `/projects/[slug]`, and no `out/resume.pdf`.
- PDF metadata was clean for paths/private names, but PDF text contains confidential employer/client names. The PDF is therefore quarantined; metadata checks are not a privacy guarantee. The privacy gate now extracts PDF text and scans filenames.

## 9. Remaining risks and merge blockers

1. **Historical Git exposure** — material confidentiality blocker; requires a founder decision (accept, rewrite, or visibility change). Not fixed by this PR.
2. **GitHub Actions** — PR #3 checks `app` and `guard` were green; the new Phase 1 workflow changes are uncommitted and have not been pushed/observed on GitHub yet.
3. The resume PDF was removed/quarantined from the public worktree and backed up privately outside the repository. PDF text extraction is now part of the privacy gate. The current public history still contains the earlier PDF blob; no history rewrite was performed.
4. `04-portfolio/_archive` and the raw reference folder exist only outside the repo now; any local copy outside the backup is out of scope.

## 10. Final commit and PR status

- PR #3 is MERGED. Merge commit: `8460eb792cf91ef28b28a369eb1724ad760707f4`; local PR head: `e92bc697423000433f25e3a1e2fb378288f10246`; local `main` is stale at `0cd3e9f`.
- This report is a historical review artifact; it has been corrected for the merge/CI/status facts above. It is not a confidentiality resolution.
- Phase 1 work is isolated in a separate worktree `feat/sarwanlabs-stitch` based on `8460eb7`; it is uncommitted and has no PR, merge, or `main` change.
