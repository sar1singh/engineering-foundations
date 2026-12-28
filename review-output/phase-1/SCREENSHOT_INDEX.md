# Screenshot Index — Phase 1

Capture set: 12 page/view combinations at desktop 1280px and mobile 390px, plus one reduced-motion home capture. The desktop and mobile contact sheets contain all 12 captures each.

## Contact sheets

- `screenshots/desktop-contact-sheet.png` — 12 desktop captures (1280px viewport, full-page).
- `screenshots/mobile-contact-sheet.png` — 12 mobile captures (390px viewport, full-page).

## Screen index

| Screen | Desktop file | Mobile file |
|---|---|---|
| Homepage | `desktop-home.png` | `mobile-home.png` |
| Systems Lab | `desktop-systems-lab.png` | `mobile-systems-lab.png` |
| Case Studies index | `desktop-case-studies.png` | `mobile-case-studies.png` |
| Case Study Detail (`concurrent-seat-booking`) | `desktop-case-study-detail.png` | `mobile-case-study-detail.png` |
| About | `desktop-about.png` | `mobile-about.png` |
| Contact | `desktop-contact.png` | `mobile-contact.png` |
| Projects (compatibility index) | `desktop-projects.png` | `mobile-projects.png` |
| Project Detail (`concurrent-seat-booking`) | `desktop-project-detail.png` | `mobile-project-detail.png` |
| Architecture | `desktop-architecture.png` | `mobile-architecture.png` |
| Experience | `desktop-experience.png` | `mobile-experience.png` |
| Writing | `desktop-writing.png` | `mobile-writing.png` |
| Resume | `desktop-resume.png` | `mobile-resume.png` |

## Additional captures

- `screenshots/reduced-motion-home.png` — reduced-motion home capture.
- `screenshots/checklist.md` — 174-assertion DOM/layout checklist result.
- `screenshots/route-matrix.md` — 22 static route checks, including all six case-study and six project detail routes.
- `screenshots/README.md` — capture notes and limitations.

## Freshness and provenance

- Build artifact timestamp: `04-portfolio/sarwanlabs/out/index.html` and `out/systems-lab/index.html` at `06:51` local.
- Screenshot files at `06:52` local.
- No application source changed after the build that produced the screenshots. Review preparation added only `review-output/` and copied the existing capture set; it did not regenerate or modify the captures.
- The captures were produced by the existing browser automation setup against the static export. They are not placeholders or fabricated images.
- The contact sheets are composites of the individual full-page captures; the individual files are also included.

## Limitations

- Pixel-level visual validation is not claimed. Automated checks are DOM/layout-based; the environment’s vision tooling returns HTTP 402, so visual review requires a human.
- The capture set covers foundation routes only. It does not exercise the intentionally deferred animations, interactive lab topology, case-study playback, contact backend, deployment, or new case-study content.
- The mobile menu open/close and keyboard/skip-link behavior are covered by the assertion checks and code review, not by a separate open-menu screenshot.
- Image/screenshot visual content remains subject to human review; see `PRIVACY_REVIEW.md` for the manual checklist.