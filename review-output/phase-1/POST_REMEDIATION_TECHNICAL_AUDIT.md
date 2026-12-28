# SarwanLabs — Post-Remediation Technical Audit

**Audit type:** READ-ONLY
**Worktree:** `C:/Users/sar1s/Documents/MyWork/Git/sarwanlabs-stitch`
**Branch:** `feat/sarwanlabs-stitch`
**Base/HEAD:** `8460eb792cf91ef28b28a369eb1724ad760707f4`
**Commits since base:** 0
**Scope:** No source, test, dependency, or documentation changes were made **by this audit**. The only new file is this report. Pre-existing uncommitted Phase 1 remediation changes remain in the worktree and are not part of this audit's changes. Temporary Firefox config/spec used for investigation were removed.

## 1. Dependency security findings

`npm audit` reports **8 vulnerabilities (1 moderate, 4 high, 3 critical)**. `npm audit --omit=dev` reports **5 vulnerabilities (4 high, 1 critical)**. The “prod” audit is not a clean production-only signal because the lockfile/optional-peer graph includes Playwright packages nested under Next.

### Installed packages and paths

| Package | Installed | Direct/transitive | Dev/prod | Path |
|---|---:|---|---|---|
| `next` | 15.5.4 | Direct | Production dependency | root |
| `react` / `react-dom` | 19.1.1 | Direct | Production dependency | root |
| `sharp` | 0.34.5 | Transitive, optional from `next@15.5.4` (`optionalDependencies.sharp: ^0.34.3`) | Production install/optional | `node_modules/sharp` |
| `postcss` | 8.4.31 | Transitive from `next@15.5.4` | Build-time | `node_modules/postcss` |
| `@playwright/test` | 1.51.1 | Direct dev; also optional peer of `next@15.5.4` | Dev/test | `node_modules/@playwright/test` |
| `playwright` | 1.51.1 | Transitive from `@playwright/test` | Dev/test | `node_modules/playwright` |
| `vitest` | 3.2.7 | Direct dev | Dev/test | root |
| `@vitest/mocker` | 4.x | Transitive from `vitest` | Dev/test | nested |
| `tinypool` | 2.x | Transitive from `vitest` | Dev/test | nested |

`npm ls --omit=dev` shows `next` nested with `@playwright/test` → `playwright`, `postcss`, and optional `sharp`; `--depth=0` only shows `next`, `react`, `react-dom`. `npm explain @playwright/test` confirms it is both a root dev dependency and an optional peer of `next`.

### Advisory summary

| Package | Package severity | Advisories | IDs |
|---|---|---:|---|
| `next` | critical | 38 (4 critical, 14 high, 18 moderate, 2 low) | GHSA list below |
| `sharp` | high | 3 high | GHSA-f88m-g3jw-g9cj, GHSA-rgj7-g3m4-5g8c, GHSA-wq5f-xc86-pv6w |
| `postcss` | high | 2 high, 2 moderate | GHSA-qx2v-qp2m-jg93, GHSA-6g55-p6wh-862q, GHSA-fxqj-rqcc-2cmp, GHSA-r28c-9q8g-f849 |
| `@playwright/test` | high | 0 direct advisories; high via `playwright` | GHSA-7mvr-c777-76hp |
| `playwright` | high | 1 high | GHSA-7mvr-c777-76hp |
| `vitest` | critical | 1 moderate | GHSA-82fw-gwwq-j7x9 |
| `tinypool` | critical | 2 critical | GHSA-5gmw-xhrv-c9v3, GHSA-85c8-ppgw-ccpr |
| `@vitest/mocker` | moderate | 2 moderate | GHSA-82fw-gwwq-j7x9, GHSA-qxg6-89mg-rqv8 |

`sharp` advisories also include these CVE IDs in their descriptions: CVE-2026-33327, CVE-2026-33328, CVE-2026-35590, CVE-2026-35591 (libvips), GHSA-g89c-p67h-r497 and GHSA-2jg2-4ch7-h545 (libheif), and CVE-2026-96889 (librsvg).

### Next.js advisories (38)

| GHSA | Severity | Title |
|---|---|---|
| GHSA-9QR9-H5GF-34MP | critical | RCE in React Flight protocol |
| GHSA-W37M-7FHW-FMV9 | moderate | Server Actions source code exposure |
| GHSA-MWV6-3258-Q52C | high | DoS with Server Components |
| GHSA-9G9P-9GW9-JX7F | moderate | DoS via Image Optimizer remotePatterns |
| GHSA-H25M-26QC-WCJF | high | HTTP request deserialization DoS with insecure RSC |
| GHSA-GGV3-7P47-PFV8 | moderate | HTTP request smuggling in rewrites |
| GHSA-3X4C-7XQ6-9PQ8 | moderate | Unbounded next/image disk cache growth |
| GHSA-Q4GF-8MX6-V5V3 | high | DoS with Server Components |
| GHSA-8H8Q-6873-Q5FJ | high | DoS with Server Components |
| GHSA-3G8H-86W9-WVMQ | low | Middleware/Proxy redirect cache poisoning |
| GHSA-FFHC-5MCF-PF4Q | moderate | XSS in App Router CSP nonces |
| GHSA-VFV6-92FF-J949 | low | Cache poisoning via RSC cache-busting collisions |
| GHSA-GX5P-JG67-6X7H | moderate | XSS in beforeInteractive scripts |
| GHSA-MG66-MRH9-M8JX | high | DoS via connection exhaustion with Cache Components |
| GHSA-H64F-5H5J-JQJH | moderate | DoS in Image Optimization API |
| GHSA-C4J6-FC7J-M34R | high | SSRF in WebSocket upgrades |
| GHSA-492V-C6PP-MQQV | high | Middleware/Proxy bypass via dynamic route injection |
| GHSA-WFC6-R584-VFW7 | moderate | Cache poisoning in RSC responses |
| GHSA-267C-6GRR-H53F | high | Middleware/Proxy bypass via segment-prefetch routes |
| GHSA-36QX-FR4F-26G5 | high | Middleware/Proxy bypass in Pages Router i18n |
| GHSA-M99W-X7HQ-7VFJ | high | DoS in App Router Server Actions |
| GHSA-89XV-2M56-2M9X | high | SSRF in Server Actions on custom servers |
| GHSA-68G3-V927-F742 | moderate | Cache confusion of response bodies |
| GHSA-4633-3J49-MH5Q | moderate | Cache confusion with invalid UTF-8 bodies |
| GHSA-4C39-4CCG-62R3 | moderate | Unbounded Server Action payload in Edge runtime |
| GHSA-P9J2-GV94-2WF4 | high | SSRF in rewrites via destination hostname |
| GHSA-Q8WF-6R8G-63CH | moderate | DoS in Image Optimization API with SVGs |
| GHSA-955P-X3MX-JCVP | moderate | Unauthenticated disclosure of internal Server Function endpoints |
| GHSA-P293-QW3H-JR36 | critical | Unauthenticated RCE on Windows-hosted servers |
| GHSA-2XP9-VWFH-VXW4 | critical | Unauthenticated RCE in Image Optimization with AVIF |
| GHSA-4JQV-MC3X-M676 | moderate | Cache poisoning of SSG/ISR pages |
| GHSA-MCJ8-R9MP-W47P | moderate | Cache poisoning/ cross-user substitution in SSG/ISR |
| GHSA-2464-FHR4-W9XW | critical | Unauthenticated RCE in Image Optimization with SVG |
| GHSA-P3M5-59MP-JV5R | high | DoS in App Router Server Actions |
| GHSA-26HH-7CQF-HHC6 | high | Middleware/Proxy bypass — incomplete fix follow-up |
| GHSA-7QX7-33QX-RQX2 | moderate | SVG rejection bypass in image optimization |
| GHSA-F3MH-RXG3-F5G2 | moderate | HttpOnly cookie exposure on Edge runtime |
| GHSA-PC58-HWJQ-P385 | moderate | Cross-client response injection/self-hosted forwarding |

### Are vulnerable packages in the production build?

- **Static export artifact (`out/`):** no `sharp`, `playwright`, or PostCSS build frames; `out` contains only static HTML/assets. `next` is a build-time framework, not a runtime server in this static-export deployment.
- **Production install graph (`npm ci --omit=dev`):** nested `sharp` (optional), `postcss`, and Playwright/Playwright packages are still present under `next`; `npm ls --omit=dev` confirms the nested paths. If only the `out` directory is deployed and no Next server/image optimizer runs, they are not in the served artifact. If a Next server or image optimizer is used, they are relevant.
- **`next`:** direct production dependency; build-time and potential runtime if a Next server is introduced.
- **`sharp`:** optional transitive dependency; used by Next image optimization when enabled; not bundled in static export.
- **`postcss`:** build-time CSS processing; not in static export.
- **`@playwright/test` / `playwright`:** dev/test/optional-peer packages; not in static export; `npm audit --omit=dev` includes them because of the optional-peer/lock graph.
- **`vitest` / `@vitest/mocker` / `tinypool`:** dev/test only.

### Patched versions and safe upgrade path

- `next`: **15.5.31** is the audit-recommended patch/backport (not major). `npm view` confirms 15.5.31 exists and the `backport` dist-tag points to it. React 19.1.1 is within its peer range (`^19.0.0`).
- `sharp`: **0.35.6** is patched (advisory range `<=0.35.5-rc.1`).
- `postcss`: **8.5.23+** is patched (advisory range `<=8.5.22`).
- `@playwright/test` / `playwright`: advisory fixed in **1.55.1**; `npm audit fix --dry-run` chose **1.66.1** because of the caret range. Dev-only.
- `vitest`: **5.1.2** fixes the dev-only Vitest/TinyPool/@vitest-mocker advisories, but it is a major upgrade.
- Important nuance: a dry-run of `next@15.5.31` alone still keeps `sharp@0.34.5` and `postcss@8.4.31` because Next’s optional/postcss ranges allow those versions. `npm install next@15.5.31 postcss@8.5.23 sharp@0.35.6 --dry-run` resolves all patched versions, but that combination was **not applied**. A plain `next@15.5.31` upgrade is therefore not sufficient by itself; use explicit overrides/direct upgrades for `sharp` and `postcss`, then verify with `npm audit`.
- `npm audit fix --dry-run` would move Playwright to 1.66.1 but would not resolve Next/Sharp/PostCSS; `npm audit fix --force` is needed for Next but still needs the sharp/postcss resolution check.

### Upgrade risk

- Next 15.5.31 is a patch/backport; React 19.1.1 is peer-compatible. Still rerun typecheck, unit tests, production build/static export, and Playwright Chromium/Firefox after the upgrade.
- Sharp 0.35.6 and PostCSS 8.5.23 are transitive/optional upgrades; dry-run resolves them, but build/static-export and image-optimization behavior need verification.
- Playwright 1.55.1/1.66.1 is dev-only; rerun browser tests. Vitest 5.1.2 is major/dev-only; separate upgrade with config/test review.
- No package files or lockfile were modified by this audit.

## 2. Playwright and CI audit

### Files inspected

`playwright.config.ts`, `tests/a11y.spec.ts`, `package.json`, `package-lock.json`, `vitest.config.ts`, `.github/workflows/sarwanlabs-ci.yml`.

### Findings

| Finding | Classification | Detail / recommendation |
|---|---|---|
| Playwright is lock-pinned but package range is caret | Medium/Low | `@playwright/test` is `^1.51.1`; `package-lock.json` pins 1.51.1 and `npm ci` is reproducible. Use an exact `1.51.1` (or `~1.51.1`) if strict reproducibility is desired. |
| `npx --yes serve` is unpinned and not in the lockfile | Medium | The webServer command (`npm run build && npx --yes serve out -l 4173`) and `start` (`npx serve out`) fetch the latest `serve` at runtime. Current latest is 14.2.8. Pin `serve@14.2.8` as a devDependency or use `npx --yes serve@14.2.8`; better, replace with a small committed static server or pinned `http-server`. |
| CI installs Chromium and OS deps correctly | Low/OK | `npx playwright install --with-deps chromium` matches Playwright 1.51.1 and ubuntu-latest. |
| CI builds before browser tests | OK | Workflow runs `npm ci`, typecheck, unit tests, `npm run build`, then installs Playwright and runs `npm run test:a11y`. The Playwright webServer also builds, so the build is redundant but not a failure. |
| Test server cleanup | OK/needs confirmation | Playwright manages the webServer process and terminates it after the run; CI job exit also cleans up. No explicit teardown test was added. |
| `reuseExistingServer` local | Low | `!process.env.CI` allows local reuse of a server on port 4173, which could be stale. CI uses `false`; local reuse is convenient but can mask a stale build. Consider `false` or a build-output check. |
| Browser tests can pass despite focus regressions | High test gap | The suite is Chromium-only and does not run Firefox in CI. Firefox 150.0.2 exposed a real route-change focus failure (11/12). Chromium-only CI would not catch it. |
| Tests use real keyboard/focus, not only ARIA | Mostly OK | `openMenu` uses keyboard Enter and asserts `toBeFocused`; Tab/Shift+Tab uses keyboard; route/resize use focus assertions. ARIA assertions are supplementary. Coverage gaps remain for toggle-close cleanup, resize `aria-expanded`, route inert cleanup, touch, and all background focusables. |
| CI determinism | Medium | Local 12/12 Chromium; Firefox 11/12 with explicit executable. Unpinned `serve` and no Firefox/Safari jobs reduce reproducibility/coverage. Pin `serve`, pin Playwright exact, add Firefox (and optionally WebKit) jobs, and run an audit gate. |
| GitHub Actions versions | Low | `actions/checkout@v4` and `actions/setup-node@v4` are major-tag references, not commit SHAs; supply-chain hardening recommendation, not current failure. |
| Vitest split | OK | `vitest.config.ts` includes only `**/*.test.ts`; `npm run test` remains 15/15 and does not collect the Playwright spec. |

### CI reproducibility conclusion

The suite can run deterministically in GitHub Actions with the current Chromium-only setup, but it is not sufficient for the accessibility claim: Firefox route focus fails, and the server/Playwright versions are not fully pinned. Recommended: pin `serve@14.2.8` or replace it, pin Playwright exactly, add a Firefox project/job, and add `npm audit --omit=dev`/scheduled audit.

## 3. Accessibility implementation audit

### What is correct

- Skip link: `main` has `tabIndex={-1}`; keyboard activation focuses it and the URL gets `#main`; `main:focus-visible` provides an outline. Chromium and Firefox skip-link tests pass.
- Open/focus: `toggleRef`/`menuRef` are attached; opening focuses the first mobile link via `requestAnimationFrame`; `aria-expanded`/`aria-controls` are correct; no `aria-modal`/dialog role.
- Trap: the document keydown handler includes the toggle plus all menu links/CTA; Tab/Shift+Tab wrap at both ends. Chromium and Firefox containment tests pass.
- Escape: closes and focuses the toggle; Chromium and Firefox Escape tests pass; inert cleanup assertions pass in Chromium.
- Resize: closing/moving focus to desktop nav/brand and hiding the mobile panel; Chromium test passes. Firefox resize test passes.
- Route changes: Chromium closes and focuses new `<main>`; Firefox 11/12 passes route focus for other tests but **fails the route-focus assertion** (details below).
- Inert background: `main`, `footer`, and `.brand` are inert while open; cleanup removes them on Escape in Chromium. No `aria-modal`/dialog semantics.

### Bugs / edge cases / test gaps

1. **High — Firefox route-change focus fails.** In Firefox 150.0.2, after activating a mobile menu link, `#main` is not focused; `document.activeElement` is `BODY`, even after 2s. `main` is not inert, and manual `main.focus()` succeeds. Chromium passes. This is a real cross-browser regression in the required route-change focus behavior. The route effect currently calls `setOpen(false)` and schedules `main.focus()` in `requestAnimationFrame`; Firefox appears to end with focus on BODY (focus may be reset after the route effect or the focus is not retained). A more robust approach is to focus in an effect tied to the post-close/route render, with a retry or a short timeout after inert cleanup, and add a Firefox CI job. This is not covered by the Chromium-only 12-test suite.
2. **Medium — skip link is not inert while the menu is open.** The trap covers the toggle/menu/CTA, and `main`/footer/brand are inert, but the skip link remains outside the inert set. Keyboard Tab is trapped, but screen-reader browse/click access to the skip link remains while the menu is open. Inerting the skip link (or otherwise including it in the background inert set) would make “all background interactive elements” true. Not covered by the 12 tests.
3. **Medium/Low — toggle-close cleanup is not explicitly tested.** The generic `open` effect cleanup should remove inert on toggle close, but the suite only asserts inert cleanup after Escape. Add a toggle-close cleanup assertion.
4. **Low — resize-back `aria-expanded` is not asserted.** The resize test asserts hidden/toggle hidden/desktop nav/focus, but not that `.nav-toggle` has `aria-expanded="false"` after resizing back to mobile. The code sets it false; add an assertion.
5. **Low — route inert cleanup is not asserted.** The route test asserts focus/`aria-expanded` but not that `main`/footer/brand lost inert after navigation. Add assertions.
6. **Low — touch/tap is not explicitly tested.** The mobile project sets `hasTouch: true`, but tests use keyboard/click, not `tap`. The 44px target test passes; add a tap/open/link tap test if touch-specific behavior is claimed.
7. **Low — screen-reader semantics were not manually verified.** The inline disclosure has no dialog/modal semantics, `aria-expanded`/`aria-controls`, and a labeled inner nav. The toggle’s accessible name includes both the sr-only “Close/Open navigation” and visible “Close/Menu” text, which may be announced redundantly. This is a possible Low polish issue, not a proven failure. No manual screen-reader pass was performed.
8. **Low — all background interactive elements not exhaustively tested.** The skip-link issue above; also no generic test that every visible focusable outside the trap is inert. The header `.site-nav`/`.nav-cta` are `display:none` at mobile, so they are not focusable; at desktop the menu should be closed, but that path is not tested with a forced open state.
9. **Low — inconsistent indentation** in the toggle JSX (`components/site-header.tsx` lines 131-137) from adding the ref. No functional impact; formatter cleanup recommended.
10. **Low — route effect dependency/cleanup** is keyed on `pathname` only. It closes/focuses when the menu is open; it does not focus on route changes when the menu is closed (likely intended). The Firefox failure suggests the focus timing/ordering needs a dedicated post-close effect rather than relying on a single rAF.

### Screen-reader / semantics assessment

- The disclosure is correctly not a modal: no `role="dialog"`, no `aria-modal`, no focus trap claiming modal semantics.
- `aria-expanded` and `aria-controls="mobile-nav"` are present; the toggle label changes between open/close; the inner `<nav aria-label="Mobile">` is present.
- The menu is visually hidden when closed via `display:none`; it is not in the accessibility tree.
- While open, `main`/footer/brand are inert; the skip link is the remaining background interactive exception.
- A manual screen-reader pass (NVDA/JAWS/VoiceOver) is still required; none was performed.

### Touch / keyboard usability

- Keyboard: Chromium/Firefox containment, Escape, open-focus, resize, and Chromium route tests pass; Firefox route focus fails.
- Touch: 44px targets pass for menu links/CTA/toggle; `hasTouch` is enabled, but actual tap behavior was not asserted. The implementation uses standard buttons/links, so tap should work, but this is not empirically verified by a tap test.

## 4. Cross-browser results

- **Chromium 1.51.1:** 12/12 passed, including skip link, open/focus, trap, Escape, route changes, resize, inert/no-modal, 44px, repeated cycles, active link, and desktop regression.
- **Firefox 150.0.2 (existing local build `firefox-1522`, launched with explicit `executablePath`):** 11/12 passed. The failure is `route changes close the menu and focus the new main` on `/about/`: after navigation, `#main` is inactive (`BODY`), while manual focus works and `main` is not inert. Playwright 1.51.1 expects `firefox-1475`; the local cache had `firefox-1522` (Firefox 150.0.2). No Firefox installation was performed, per the audit boundary. The temp config/spec used for this investigation were removed.
- **Safari:** cannot be tested on this Windows environment; explicitly untested.
- **Manual screen reader:** not performed; no NVDA/JAWS/VoiceOver verification claimed.

## 5. Remaining manual verification

- Re-run Firefox after the route-focus fix; add Firefox to CI (and optionally WebKit) with a pinned Playwright version.
- Manual screen-reader pass: NVDA/JAWS/VoiceOver, including open/close, Escape, Tab/Shift+Tab, route navigation, resize, and skip link.
- Manual touch/device pass: tap toggle, tap menu links, 44px targets, iOS/Android browser behavior.
- Manual visual/zoom/reflow pass at 200%/400% and with reduced motion; no pixel-level validation was performed.
- Security remediation/verification: apply and test Next 15.5.31 + sharp 0.35.6 + PostCSS 8.5.23 (or approved overrides), rerun build/tests/Playwright, then `npm audit`.
- Decide whether the static-export-only deployment materially reduces Next/Sharp/PostCSS exposure; document the deployment model.
- Add `npm audit --omit=dev`/scheduled audit to CI and decide how to handle dev-only Vitest/Playwright advisories.

## 6. Final recommendation

**Not ready for PR as-is.**

Conditions to reach ready:
1. Fix and verify the Firefox route-change focus failure; add Firefox to CI (and pin the Playwright browser build/version).
2. Resolve or explicitly accept the Next 15.5.4 critical/high advisories; recommended path is Next 15.5.31 plus explicit sharp 0.35.6 and PostCSS 8.5.23 overrides/upgrades, then rerun build/tests/Playwright and `npm audit`.
3. Pin or replace `npx --yes serve`; pin Playwright exactly; consider adding an audit gate.
4. Add the missing assertions/tests for skip-link inert, toggle-close cleanup, resize `aria-expanded`, route inert cleanup, touch, and all background focusables; optionally fix the toggle label duplication/indentation.
5. Complete manual screen-reader/touch/visual verification before claiming full accessibility.

## 7. Git state at completion

- Branch: `feat/sarwanlabs-stitch`
- HEAD/base: `8460eb792cf91ef28b28a369eb1724ad760707f4`
- Commits since base: 0
- No commits, pushes, PRs, merges, or rebases.
- No source/test/package/dependency changes **by this audit**; pre-existing Phase 1 remediation changes remain uncommitted. Only this new audit report is added by the audit.
- Temporary Firefox config/spec removed.
- `git diff --check` clean.