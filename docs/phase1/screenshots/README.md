# Phase 1 screenshots and checklist

- `desktop-contact-sheet.png` — 12 desktop page captures (1280px).
- `mobile-contact-sheet.png` — 12 mobile page captures (390px).
- `checklist.md` — 174 automated assertions across 12 routes at desktop/mobile plus reduced-motion and focus checks. Failed checks: 0; console/page errors: 0.
- `route-matrix.md` — 22 static route checks: `/`, `/about`, `/experience`, `/projects`, `/architecture`, `/writing`, `/resume`, `/contact`, `/systems-lab`, `/case-studies`, all six `/case-studies/[slug]` routes, and all six `/projects/[slug]` routes. Failed: 0; console/page errors: 0.

Individual captures:

- Desktop: `desktop-*.png`
- Mobile: `mobile-*.png`
- Reduced-motion: `reduced-motion-home.png`

The automated checklist is DOM/layout-based. Pixel-level visual review remains unavailable in this environment (vision tooling returns HTTP 402), so the screenshots are provided for human review. The capture set covers the foundation routes; it does not exercise the intentionally deferred animations, interactive lab topology, or case-study playback.