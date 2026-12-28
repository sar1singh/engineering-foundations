# Changed File Inventory — SarwanLabs Phase 1

- Branch: `feat/sarwanlabs-stitch`
- Base: `8460eb792cf91ef28b28a369eb1724ad760707f4`
- HEAD: `8460eb792cf91ef28b28a369eb1724ad760707f4`
- Commits since base: `0`
- Excluded from this inventory and the implementation diff: `review-output/` (this review package), `docs/phase1/` (existing review capture set), generated `node_modules/`, `.next/`, `out/`.

Tracked changes: 25 (18 modified, 7 deleted).
New untracked implementation/privacy files: 9.

| Status | File | Note |
|---|---|---|
| `M` | `.github/workflows/sarwanlabs-ci.yml` | CI: static export assertions + privacy guard/poppler-utils. |
| `M` | `04-portfolio/PORTFOLIO_REDESIGN_SPEC.md` | Documentation: dark Stitch spec, 12 routes, privacy/non-goals. |
| `D` | `04-portfolio/Sarwan_Singh_Software_Architect_Resume.pdf` | Removed public PDF; private backup preserved outside worktree. |
| `D` | `04-portfolio/assets/proj-arrakis.png` | Removed legacy client-named project image; private backup preserved outside worktree. |
| `D` | `04-portfolio/assets/proj-cox.png` | Removed legacy client-named project image; private backup preserved outside worktree. |
| `D` | `04-portfolio/assets/proj-icici.png` | Removed legacy client-named project image; private backup preserved outside worktree. |
| `D` | `04-portfolio/assets/proj-niyo.png` | Removed legacy client-named project image; private backup preserved outside worktree. |
| `D` | `04-portfolio/case-studies/shiplink-zero-login-status-portal.md` | Removed Shiplink case-study markdown; private backup preserved outside worktree. |
| `M` | `04-portfolio/sarwanlabs/app/architecture/page.tsx` | Architecture: shared method; /case-studies CTA. |
| `M` | `04-portfolio/sarwanlabs/app/globals.css` | Dark Stitch tokens, typography, responsive/accessibility foundations. |
| `M` | `04-portfolio/sarwanlabs/app/layout.tsx` | Root fonts/metadata, skip link, no public PDF link. |
| `M` | `04-portfolio/sarwanlabs/app/page.tsx` | Home: featured work, /case-studies CTA, Systems Lab link, design-only labels. |
| `M` | `04-portfolio/sarwanlabs/app/projects/[slug]/page.tsx` | /projects/[slug] compatibility wrapper using shared ProjectDetail. |
| `M` | `04-portfolio/sarwanlabs/app/projects/page.tsx` | /projects compatibility wrapper using shared CaseStudiesIndex. |
| `M` | `04-portfolio/sarwanlabs/app/resume/page.tsx` | Resume: no public PDF; CV on request. |
| `M` | `04-portfolio/sarwanlabs/components/site-footer.tsx` | Footer/utility links. |
| `M` | `04-portfolio/sarwanlabs/components/site-header.tsx` | Responsive header, mobile menu, active state, Escape close. |
| `M` | `04-portfolio/sarwanlabs/lib/content.test.ts` | Content/featured coverage test. |
| `M` | `04-portfolio/sarwanlabs/lib/navigation.test.ts` | Navigation test. |
| `M` | `04-portfolio/sarwanlabs/lib/navigation.ts` | Navigation model including /systems-lab and /case-studies. |
| `D` | `04-portfolio/sarwanlabs/public/resume.pdf` | Removed public PDF; private backup preserved outside worktree. |
| `M` | `README.md` | README: new routes, privacy/link status, CI notes. |
| `M` | `docs/phase0/AUDIT_AND_SPEC.md` | Documentation: route counts, architecture/Phase 1 reconciliation. |
| `M` | `docs/phase0/PR3_REVIEW_REPORT.md` | Documentation: merged/CI/routes/privacy reconciliation. |
| `M` | `docs/phase0/SCRUB_LOG.md` | Documentation: backup/removal/quarantine reconciliation. |
| `??` | `04-portfolio/sarwanlabs/app/case-studies/[slug]/page.tsx` | New route/component for /systems-lab or /case-studies. |
| `??` | `04-portfolio/sarwanlabs/app/case-studies/page.tsx` | New route/component for /systems-lab or /case-studies. |
| `??` | `04-portfolio/sarwanlabs/app/systems-lab/page.tsx` | New route/component for /systems-lab or /case-studies. |
| `??` | `04-portfolio/sarwanlabs/components/architecture-method.tsx` | New route/component for /systems-lab or /case-studies. |
| `??` | `04-portfolio/sarwanlabs/components/case-studies/CaseStudiesIndex.tsx` | New route/component for /systems-lab or /case-studies. |
| `??` | `04-portfolio/sarwanlabs/components/case-studies/ProjectDetail.tsx` | New route/component for /systems-lab or /case-studies. |
| `??` | `04-portfolio/sarwanlabs/tests/privacy.test.ts` | New untracked implementation file. |
| `??` | `docs/phase0/PRIVACY_GATE.md` | New privacy gate documentation. |
| `??` | `scripts/check-privacy.sh` | New privacy gate: text/PDF/filename/image review. |

## Counts by status

- Modified tracked: 18
- Deleted tracked: 7
- Untracked implementation/privacy: 9

## Notes

- The implementation diff is generated in `IMPLEMENTATION_DIFF.md` with the full tracked diff and contents of the untracked implementation files.
- `review-output/phase-1/` is this review package; it is untracked and intentionally excluded from the implementation diff.
- `docs/phase1/screenshots/` is the existing review capture set; it is copied into this package, not modified or moved.
- No build output, `node_modules`, `.next`, or `out` content is included.
