# SarwanLabs Phase 1 — Accessibility Remediation Report

**Status:** Implemented and verified in `feat/sarwanlabs-stitch`. No commit, push, PR, merge, or deployment was performed.

**Worktree:** `C:/Users/sar1s/Documents/MyWork/Git/sarwanlabs-stitch`
**Branch:** `feat/sarwanlabs-stitch`
**Base:** `8460eb792cf91ef28b28a369eb1724ad760707f4`
**HEAD:** `8460eb792cf91ef28b28a369eb1724ad760707f4`
**Commits since base:** 0

## 1. Root cause and corrections

### Skip-link target

The skip link pointed at `<main id="main">`, but `main` was not focusable. Activating the link changed the URL hash but left keyboard focus on the skip link. The smallest correction is to make the target programmatically focusable and give it a visible focus style:

- `app/layout.tsx`: added `tabIndex={-1}` to `<main id="main">`.
- `app/globals.css`: added `main:focus-visible` with a 2px `--amber` outline and 4px offset.
- No JavaScript focus handler was added, per the approved approach.

### Mobile navigation focus and state

The previous inline menu had no focus trap, no focus movement into the panel, no Escape focus restoration, no route-change focus handling, and no resize handling. Its CSS also had a desktop-exposed `.mobile-nav.is-open { display: block; }` rule outside the mobile media query, which could keep the mobile panel visible at desktop widths if the state remained open.

Corrections in `components/site-header.tsx`:

- Added `toggleRef` and `menuRef` and attached them to the toggle and menu.
- On open, moved focus to the first focusable menu item after paint.
- Added a document keydown listener while open:
  - `Escape` closes the menu and restores focus to the toggle.
  - `Tab`/`Shift+Tab` cycles through the toggle, mobile links, and CTA, wrapping at both ends.
  - If focus is outside the trapped set, focus is pulled back into it.
- Added route-change handling: when the pathname changes while the menu is open, the menu closes and focus moves to the new page's `<main id="main">`.
- Added `matchMedia("(max-width: 900px)")` handling: resizing to desktop closes the menu and moves focus to the first desktop nav link or brand; resizing to mobile keeps it closed.
- Added background inerting while open: `main`, `footer`, and `.brand` receive `inert`; cleanup removes it on close/route/resize. The inline disclosure does not use `aria-modal` or dialog semantics.
- Preserved the existing inline navigation design, spacing, responsive behavior, and 44px interaction targets.

CSS correction in `app/globals.css`:

- Removed the base `.mobile-nav.is-open { display: block; }` rule so the panel is only visible inside the mobile media query. The media-query rule remains.
- Added `main:focus-visible`.

No `<dialog>`, `aria-modal`, or modal semantics were introduced.

## 2. Files changed by this pass

### Existing worktree changes included in the branch (not modified here)

The worktree already contained uncommitted Phase 1 changes before this pass (fonts/layout/nav restructuring, portfolio content cleanup, etc.). This pass did not modify those unrelated files.

### Files added or changed for this remediation

| File | Change |
|---|---|
| `04-portfolio/sarwanlabs/app/layout.tsx` | `tabIndex={-1}` on `<main id="main">` |
| `04-portfolio/sarwanlabs/app/globals.css` | `main:focus-visible`; removed base `.mobile-nav.is-open` display rule |
| `04-portfolio/sarwanlabs/components/site-header.tsx` | Refs, focus movement, Tab/Shift+Tab trap, Escape restore, route focus, resize close/focus, background inerting |
| `04-portfolio/sarwanlabs/package.json` | Added `test:a11y` script and `@playwright/test` devDependency |
| `04-portfolio/sarwanlabs/package-lock.json` | Playwright dependency update |
| `04-portfolio/sarwanlabs/playwright.config.ts` | Browser test config; builds/serves static export; Chromium at 390px and 1024px |
| `04-portfolio/sarwanlabs/tests/a11y.spec.ts` | 12 browser-level accessibility/focus tests |
| `04-portfolio/sarwanlabs/vitest.config.ts` | Limits Vitest to `*.test.ts` so the Playwright spec is not collected by `npm run test` |
| `04-portfolio/sarwanlabs/.gitignore` | Ignores Playwright reports/results |
| `.github/workflows/sarwanlabs-ci.yml` | Installs Chromium and runs `npm run test:a11y` after build |

### Why Playwright was added

There was no committed browser automation setup: `package.json` had no Playwright dependency, `tests/` contained only Vitest unit/privacy/guard tests, and CI had no browser job. A Playwright spec is not reliably runnable through the existing Vitest suite, and committing browser-level tests required a package/lock entry, a config, a test script, CI browser installation, and a Vitest include/exclude split so the existing unit suite still runs 15/15. The external scratch Playwright installation was not treated as the committed setup because it is not reproducible from the repository.

## 3. Test coverage and actual results

### Automated verification

| Check | Command | Result |
|---|---|---|
| Typecheck | `npm run typecheck` | Passed |
| Existing unit/privacy tests | `npm run test` | 4 files, 15 tests passed |
| Production build / static export | `npm run build` | Passed; 25/25 static pages; export 2/2 |
| Privacy guard | `bash scripts/check-privacy.sh` | `Confidentiality guard: clean`; `Privacy gate: clean` |
| Browser accessibility tests | `npm run test:a11y` | 12/12 passed |
| Whitespace/merge check | `git diff --check` | Clean |

Playwright coverage includes:

- Skip-link focus on 390px and 1024px, including `#main` focus and a visible outline.
- Menu opening with focus movement to the first mobile link.
- `aria-expanded`, `aria-controls`, and visible menu state.
- Tab/Shift+Tab containment and wrapping at both ends.
- Escape closing the menu and restoring focus to the toggle, with inert cleanup.
- Route changes to `/about/` and `/projects/` closing the menu and focusing the new `<main>`.
- Resizing 390px → 1024px closing the menu, hiding the toggle/mobile panel, showing desktop nav, and moving focus; resizing back to 390px keeping it closed.
- Background inerting (`main`, `footer`, `.brand`) and cleanup.
- Absence of `aria-modal` and dialog semantics.
- 44px interaction targets for mobile links, CTA, and toggle.
- Repeated open/close cycles.
- Active link `aria-current="page"` on `/about/`.
- Desktop regression: toggle/mobile menu hidden, desktop nav visible, skip link works.

Final Playwright output: **12 passed** (390px mobile and 1024px desktop projects; Chromium).

### Actual build/test evidence

- `npm run build`: compiled successfully; 25/25 static pages; `Exporting (2/2)`.
- `npm run test`: 15/15 passed.
- `npm run test:a11y`: 12/12 passed.
- `npm run typecheck`: passed.
- `bash scripts/check-privacy.sh`: clean.
- `git diff --check`: clean.

### Browser automation / CI changes

- Added `@playwright/test@1.51.1` as a devDependency.
- Added `playwright.config.ts`; the webServer runs `npm run build && npx --yes serve out -l 4173`.
- Added `tests/a11y.spec.ts`.
- Added `vitest.config.ts` with `include: ["**/*.test.ts"]` so `npm run test` continues to run only Vitest unit/privacy tests.
- Added `"test:a11y": "playwright test"`.
- CI now installs Chromium with `npx playwright install --with-deps chromium` and runs `npm run test:a11y` after `npm run build`.
- Playwright report/test artifacts are ignored via `.gitignore`.

## 4. Before/after behavior

| Scenario | Before | After |
|---|---|---|
| Activating skip link | URL hash changed; focus stayed on the skip link | Focus moves to `<main id="main">`; visible focus outline; hash preserved |
| Opening mobile menu | Focus remained on the toggle | Focus moves to the first mobile link; `aria-expanded="true"` |
| Tab/Shift+Tab while open | Browser could move focus outside the menu | Focus cycles through toggle + mobile links + CTA, wrapping at both ends |
| Escape while open | Menu closed; focus was not restored | Menu closes; focus returns to toggle; inert background removed |
| Menu link activation | Menu closed but focus could remain on the link/new page | Menu closes; focus moves to the new page's `<main>` |
| Resize to desktop while open | CSS rule could leave the mobile panel exposed at desktop widths | Menu closes; panel/toggle hidden; desktop nav visible; focus moves to desktop nav/brand |
| Background while menu open | Background remained reachable by keyboard/AT | `main`, `footer`, and brand are inert; cleanup on close |
| Modal semantics | — | Inline disclosure; no `aria-modal`, no dialog role |

Default design, spacing, typography, and responsive layout were not intentionally changed. No default screenshot regeneration was required; focus states are covered by the browser tests.

## 5. Remaining limitations

- Automated browser coverage is Chromium only. Firefox and Safari were not run in this pass.
- No manual screen-reader/AT pass, cognitive/usability review, or pixel-level visual validation was performed.
- The focus trap is keyboard-only and uses JavaScript; screen-reader browse mode is handled by inerting the main/footer/brand while open, but a manual AT pass is still recommended.
- Route-change focus assumes the new page renders a `#main` element. All current routes do.
- The menu remains an inline disclosure, not a modal; it does not block the viewport or use `aria-modal`.
- Existing inherited dependency advisories were not addressed. `npm audit --omit=dev` reports 5 vulnerabilities (4 high, 1 critical) inherited from `sharp`/Next; this pass did not upgrade or patch dependencies.
- No commit, push, PR, merge, or deployment was performed.

## 6. Git status and diff summary

Working tree has 0 commits since the base. `HEAD` equals the base.

`git diff --check` is clean. The full worktree diff includes pre-existing uncommitted Phase 1 changes as well as this remediation; the files changed by this pass are listed above.

Summary of relevant new/changed files:

- Modified: `.github/workflows/sarwanlabs-ci.yml`, `04-portfolio/sarwanlabs/.gitignore`, `04-portfolio/sarwanlabs/app/globals.css`, `04-portfolio/sarwanlabs/app/layout.tsx`, `04-portfolio/sarwanlabs/components/site-header.tsx`, `04-portfolio/sarwanlabs/package.json`, `04-portfolio/sarwanlabs/package-lock.json`
- Added: `04-portfolio/sarwanlabs/playwright.config.ts`, `04-portfolio/sarwanlabs/tests/a11y.spec.ts`, `04-portfolio/sarwanlabs/vitest.config.ts`

The full `git diff --stat` currently reports 28 files changed, 879 insertions, and 451 deletions, including the pre-existing Phase 1 worktree changes.