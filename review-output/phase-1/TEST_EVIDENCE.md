# Test Evidence — Phase 1

Review preparation was read-only. The logs below come from the existing implementation and the review capture set. The build was not rerun during review preparation because a build rewrites generated `out/` content; the prior successful build result is recorded. No application source changed after that build.

Commands are run from the repository root unless noted. Logs are in `logs/`:

- `logs/typecheck.log`
- `logs/test.log`
- `logs/privacy.log`

## 1. Typecheck

Command: `npm run typecheck` (from `04-portfolio/sarwanlabs`)

Result: **PASS** — `tsc --noEmit` exited 0 with no errors. The log contains only the command header and no diagnostics.

## 2. Unit/integration tests

Command: `npm run test` (from `04-portfolio/sarwanlabs`)

Result: **PASS — 15/15 tests across 4 files.**

- `lib/navigation.test.ts` — 4 passed
- `lib/content.test.ts` — 5 passed
- `tests/guard.test.ts` — 3 passed
- `tests/privacy.test.ts` — 3 passed

The privacy suite verifies clean text/images, a legacy client-image filename failure, and confidential-text failure.

## 3. Build

Result: **PASS — 25/25 static pages generated.**

- 12 route modules: `/`, `/about`, `/experience`, `/projects`, `/projects/[slug]`, `/architecture`, `/writing`, `/resume`, `/contact`, `/systems-lab`, `/case-studies`, `/case-studies/[slug]`.
- 6 `/case-studies/[slug]` outputs and 6 `/projects/[slug]` outputs.
- `out/resume.pdf` is absent.
- Build command: `npm run build` from `04-portfolio/sarwanlabs`.
- The build was run before review preparation; no application source changed afterward. The review package does not include `out/`, `.next/`, or `node_modules/`.

## 4. Privacy gate

Command: `bash scripts/check-privacy.sh` from the repository root.

Result: **PASS — `Privacy gate: clean`.**

- Text/confidentiality guard: clean.
- PDF text extraction: no public PDFs remain; the PDF branch was not exercised on the public surface.
- Filename scan: clean.
- Image review: six portrait images were printed for manual metadata review:
  - `04-portfolio/assets/sarwan-cutout-standing.png` — 760×820 PNG RGBA
  - `04-portfolio/assets/sarwan-cutout.png` — 760×800 PNG RGBA
  - `04-portfolio/assets/sarwan-dp.jpg` — 600×600 JPEG
  - `04-portfolio/assets/sarwan-formal.jpg` — 600×620 JPEG
  - `04-portfolio/assets/sarwan-navy.jpg` — 600×680 JPEG
  - `04-portfolio/assets/sarwan-portrait.jpg` — 800×850 JPEG, comment `Lavc62.28.101`
- No remaining public PDFs.
- The gate exits 1 on confidential text/filenames or a missing `pdftotext` when a PDF exists; CI installs `poppler-utils`.

## 5. Browser assertions

Result: **174 assertions, 0 failed, 0 console/page errors** across 12 routes at 1280/390, plus reduced-motion and focus/skip-link checks. See `screenshots/checklist.md`.

The checks include desktop/mobile rendering, dark tokens, Inter/JetBrains Mono weights, overflow, links, `/systems-lab` non-controls, mobile menu open/close, reduced motion, skip-link focus, and focus visibility. The checklist is DOM/layout-based; it is not pixel-level visual validation.

## 6. Static route matrix

Result: **22 routes, 0 failed, 0 errors.**

Coverage: `/`, `/about`, `/experience`, `/projects`, `/architecture`, `/writing`, `/resume`, `/contact`, `/systems-lab`, `/case-studies`, all six `/case-studies/[slug]` routes, and all six `/projects/[slug]` routes. See `screenshots/route-matrix.md`.

## 7. Keyboard navigation, focus, skip-link, reduced motion

A separate Playwright pass (1280 desktop and 390 mobile) produced **13 checks, 12 passed, 1 failed**:

- PASS: skip link is first focusable and visible on focus.
- FAIL: skip link target is `#main`, but `main` is not programmatically focusable, so pressing Enter does not move focus to `main`. This is a real accessibility finding; see `CODE_REVIEW_FINDINGS.md`.
- PASS: skip link target has focusable content inside it.
- PASS: keyboard tab order reaches `/projects/` links after 24 tabs.
- PASS: visible focus outline on a link.
- PASS: mobile menu opens with Enter on the toggle.
- PASS: mobile menu exposes navigation links.
- PASS: mobile menu closes with Escape.
- PASS: mobile focus returns to the toggle after Escape in the tested flow.
- PASS: reduced motion shortens transitions; computed transition duration is `1e-05s` (0.01ms).
- Additional focus-order check: with the mobile menu open, Tab moves through the menu links, the CTA, then page content; the menu does not trap focus. This is a finding.

The skip-link failure and focus-trap gap are reported, not fixed.

## 8. Automated vs human review

Automated:

- Typecheck, unit/integration tests, build, privacy gate, browser assertions, route matrix, keyboard/focus/reduced-motion checks.
- Image metadata/dimensions/format via `file`; PDF text extraction when PDFs exist.

Human/manual still required:

- Visual content review of the six portrait images and any embedded text/EXIF/GPS.
- Pixel-level visual fidelity and design review; vision tooling is unavailable (HTTP 402).
- Final judgment on the accessibility findings and any production/security implications.
- CI/GitHub Actions validation, since CI was not pushed or run.

No pixel-level visual validation is claimed.