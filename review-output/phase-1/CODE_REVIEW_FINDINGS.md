# Code Review Findings — Phase 1

Read-only review. No findings were fixed. Severity: Critical / High / Medium / Low. “Verified” means the check or observation was run; it is not a claim of production readiness.

## Summary

- No Critical or High findings.
- One Medium accessibility finding: the skip-link target is not programmatically focusable.
- One Medium interaction finding: the mobile menu does not trap focus and can move into page content behind the open menu.
- Several Low findings: CI coverage of all project detail routes, an unused prop, per-route metadata, broad hero copy, privacy-script manual-review enforcement, PDF tool dependency, test-fixture obfuscation, and historical documentation labels.

## 1. Medium — skip-link target is not focusable

- File: `04-portfolio/sarwanlabs/app/layout.tsx`
- Lines: `20-24`
- Finding: The skip link is `<a className="skip-link" href="#main">`, and `<main id="main">` is rendered without `tabIndex={-1}` or equivalent focus management. The link is first focusable and visible on focus, but pressing Enter does not move focus to `main`.
- Evidence: Playwright keyboard pass: 12/13 passed; “skip link target receives focus” failed; “skip link target has focusable content” passed.
- Why it matters: Keyboard/screen-reader users may remain on the skip link instead of landing in page content; the skip link is less useful.
- Recommended correction: Give the main landmark a programmatic focus target (for example `tabIndex={-1}` on `<main id="main">`) or implement focus management on skip-link activation. Verify with Tab/Enter and a screen-reader/accessibility check.
- Status: Not fixed.

## 2. Medium — mobile menu does not trap focus

- File: `04-portfolio/sarwanlabs/components/site-header.tsx`
- Lines: `25-32` (Escape handler), `71-95` (menu markup/links)
- Finding: The mobile menu opens/closes and closes on Escape, but there is no focus trap or inert/backdrop handling. With the menu open, Tab moves through menu links, then the CTA, then page content behind the overlay. The tested flow returns focus to the toggle after Escape, but focus is not constrained while the menu is open.
- Evidence: Playwright 390px mobile pass: menu opens with Enter, exposes links, closes with Escape, returns focus to the toggle; a separate focus-order pass showed Tab moving into page content after the menu.
- Why it matters: Keyboard users can leave the modal/menu context unexpectedly; the menu behaves more like a disclosure than a trapped navigation panel.
- Recommended correction: Add a focus trap/return-focus strategy, set `inert`/aria-hidden on background content while open, and ensure the first menu link receives focus or the toggle retains a defined focus contract. Verify with Tab/Shift+Tab, Escape, and route changes.
- Status: Not fixed.

## 3. Low — CI asserts only one `/projects/[slug]` output

- File: `.github/workflows/sarwanlabs-ci.yml`
- Lines: `44-45`
- Finding: The static-export assertion checks `out/projects/concurrent-seat-booking/index.html` but not the other five project detail outputs. It does check all six `/case-studies/[slug]` outputs and the `/projects` index.
- Why it matters: The build generates all six project detail pages, but CI coverage is asymmetric; a missing one could pass.
- Recommended correction: Assert all six `/projects/[slug]` outputs (or loop over `getAllSlugs()`/the content list) and keep the case-study assertions.
- Status: Not fixed.

## 4. Low — unused `indexHref` prop

- File: `04-portfolio/sarwanlabs/components/case-studies/CaseStudiesIndex.tsx`
- Lines: `6-11`
- Finding: The component accepts and destructures `indexHref`, but computes `baseHref` from `variant` and never uses `indexHref`. Both route pages pass it.
- Why it matters: Dead API surface; future callers may assume it controls links and be surprised.
- Recommended correction: Remove the prop and its call-site arguments, or use it explicitly for the index link if that behavior is intended.
- Status: Not fixed.

## 5. Low — root metadata only; no per-route metadata

- File: `04-portfolio/sarwanlabs/app/layout.tsx`
- Lines: `10-14`
- Finding: The root layout defines a single title/description. The new `/systems-lab` and `/case-studies` routes do not have per-route metadata, Open Graph/Twitter cards, or canonical URLs.
- Why it matters: Shared previews and search snippets may be generic; route-specific intent is not surfaced.
- Recommended correction: Add `generateMetadata` or route metadata for the new pages (title, description, open graph, canonical as appropriate), while keeping the root metadata as a fallback.
- Status: Not fixed.

## 6. Low — broad hero wording

- File: `04-portfolio/sarwanlabs/app/page.tsx`
- Lines: `57-61`
- Finding: “Systems I design, build, and can defend under questioning” plus “Ten-plus years in TypeScript/Node and AWS” is broad professional positioning. The case-study records are explicitly design exercises; the hero does not distinguish professional experience from project evidence.
- Why it matters: A reader could infer production implementation/results beyond what the portfolio records state. This is a wording/evidence-boundary risk, not a factual claim in the case studies.
- Recommended correction: Keep the experience claim separate from the work evidence, or add a short qualifier such as “design exercises”/“professional experience” where appropriate. Review against the approved resume/experience copy.
- Status: Not fixed.

## 7. Low/Medium — image review prints metadata but does not enforce manual review

- File: `scripts/check-privacy.sh`
- Lines: `72-77`
- Finding: For images, the gate prints `file` metadata and a reminder to review names/screenshots/EXIF/embedded text, but it exits successfully without requiring a human sign-off or a checklist artifact.
- Why it matters: Automated metadata is not visual content review; a sensitive image could pass the gate.
- Recommended correction: Keep the metadata print, add an explicit manual checklist/CI artifact or a separate review step that must be completed, and document that the gate is not a substitute for visual review.
- Status: Not fixed.

## 8. Low — PDF extraction dependency is a hard failure

- File: `scripts/check-privacy.sh`
- Lines: `49-53`
- Finding: If a PDF exists and `pdftotext` is unavailable, the gate exits 1 with an install instruction. CI installs `poppler-utils`, but local/other environments must do the same.
- Why it matters: This is intentional fail-closed behavior, but it can surprise a contributor without poppler-utils.
- Recommended correction: Keep fail-closed behavior and add the dependency to contributor docs/README; optionally provide a clear prerequisite check.
- Status: Not fixed.

## 9. Low — test-fixture obfuscation is brittle

- File: `04-portfolio/sarwanlabs/tests/privacy.test.ts`
- Lines: `31, 39`
- Finding: The test concatenates `"proj-" + "co" + "x" + ".png"` and `"E" + "PAM."` to avoid the privacy guard self-hitting its own fixture. This is intentional but makes the test harder to read and can break if the guard patterns or fixture naming change.
- Why it matters: Test fragility/self-exclusion; not a product bug.
- Recommended correction: Use a separate fixture directory or guard allowlist/test marker so the test can use readable names, while keeping the production scan strict.
- Status: Not fixed.

## 10. Low — historical documentation labels

- Files: `docs/phase0/PR3_REVIEW_REPORT.md`, `docs/phase0/AUDIT_AND_SPEC.md`
- Finding: Historical sections/claims remain in the documents with status/date context; the Phase 1 addendum is current, but a reader could mistake pre-correction historical statements for current facts.
- Why it matters: Documentation reconciliation clarity; not a code defect.
- Recommended correction: Add explicit “historical / superseded / current” labels and review dates where the documents mix eras.
- Status: Not fixed.

## Positive observations

- `/projects` and `/projects/[slug]` are thin wrappers over shared components; `/case-studies` and `/case-studies/[slug]` share the same data/components.
- Six project records remain; the three featured records are retained; no Stitch titles were forced onto projects; no new case-study content or evidence was added.
- `/systems-lab` is an honest method landing; it has no fake controls.
- The privacy gate, CI static-export assertions, and the new routes are wired; build produces 25 pages with no `out/resume.pdf`.
- The mobile menu closes on Escape and the tested flow returns focus to the toggle; reduced motion shortens transitions; skip link is first focusable/visible; keyboard tab order reaches project links; focus outline is visible.
- The implementation diff excludes `review-output/` and `docs/phase1/`, generated directories, and the private backup.