# Accessibility Remediation Plan — Phase 1 Medium Findings

Status: **plan only. No fixes have been implemented.** This document is the only new artifact created for this task.

Scope:

- Skip-link target is not focusable.
- Mobile menu lacks focus containment.

No application source, tests, existing documentation, or CI was changed. The plan below is for a future implementation pass after approval.

---

## 1. Finding and root cause

### 1.1 Skip link does not move focus to main content

Reported location: `app/layout.tsx:20-24`

Current code:

```tsx
<a className="skip-link" href="#main">
  Skip to content
</a>
...
<main id="main">{children}</main>
```

Observed current behavior (keyboard, desktop 1280):

1. First Tab focuses the skip link (`a.skip-link`).
2. Enter changes the hash to `#main`.
3. `document.activeElement` remains `BODY`; `main.tabIndex` is the default `-1`.
4. Focus does not land on the main landmark. The page may scroll to the target, but keyboard/screen-reader focus is not moved.

Root cause:

- `#main` is an anchor target, but `<main>` is not programmatically focusable.
- An in-page anchor to a non-focusable element does not reliably transfer focus; the browser may move the scroll position or leave focus on `BODY`.
- There is no click/handler that focuses the target after navigation.

Smallest accessible correction:

- Add `tabIndex={-1}` to `<main id="main">`. A value of `-1` makes the element programmatically focusable without adding it to the normal Tab sequence. Do **not** use `tabIndex={0}`; that would add a redundant tab stop.
- Add a visible focus style for the main target, because the global `:focus-visible` rule currently targets links/buttons/inputs, not `main`. Example: `main:focus-visible { outline: 2px solid var(--amber); outline-offset: 4px; }` (or an equivalent visible indicator).
- No JavaScript focus handler is required for the smallest correction. If a browser/AT still does not move focus, the next option is a click handler that calls `target.focus()`, but the `tabIndex={-1}` correction should be tried first.

Screen-reader note: focusing the `<main>` landmark is appropriate for a skip link. The target should remain a `<main>` landmark; do not replace it with a `<div>`.

### 1.2 Mobile menu lacks focus containment

Reported location: `components/site-header.tsx:25-32,71-95`

Current code:

- State: `open`, with an effect that closes on `pathname` change.
- Escape handler: only `setOpen(false)`; no focus trap, no focus restoration, no `role`/`aria-modal`.
- Markup: `<div id="mobile-nav">` containing a `<nav aria-label="Mobile">`, links, and a CTA. It has no dialog role or modal semantics.
- CSS: `.mobile-nav { display: none; }`, `.mobile-nav.is-open { display: block; }`; at `max-width: 900px`, `.site-nav` and the desktop CTA are hidden and `.nav-toggle` is shown.

Observed current behavior (mobile 390):

1. Opening with Enter leaves focus on the toggle; `aria-expanded="true"`; the menu is visible.
2. Tab moves into the first menu link. Shift+Tab from the first link returns to the toggle.
3. Tab can continue through the menu/CTA and then into page content behind the menu; there is no containment.
4. Escape while focus is on the first link closes the menu, but `document.activeElement` becomes `BODY`; focus is not restored to the toggle.
5. Choosing a menu link navigates (e.g. `/about/`), closes the menu, but focus becomes `BODY`; the new page does not receive focus.
6. Resizing from mobile to desktop while the menu is open leaves the menu with `display: block` because `.mobile-nav.is-open` is a base rule, while the toggle becomes `display: none` and the desktop `.site-nav` becomes `display: flex`. This leaves an unintended visible mobile panel with no visible toggle.

Root causes:

- The menu is a disclosure-style panel, but it is being treated as if it needs modal containment without the semantics or background inerting that imply modal behavior.
- There is no focus trap, no stored/inert focus management, and no explicit focus restore.
- Escape only changes state; it does not manage focus.
- Route changes only set `open=false`; they do not move focus to the new page.
- The `.mobile-nav.is-open` display rule is not scoped to the mobile breakpoint, so an open state can persist visually after resizing to desktop.

Smallest accessible correction:

- Keep the existing header/inline panel structure for now; add explicit focus containment and focus management rather than converting to a different visual pattern.
- Make the open menu a modal-like navigation layer for keyboard/screen-reader purposes: use `role="dialog"` with `aria-modal="true"` and an accessible label only if the background is truly inert/top-layer. If the panel remains inline and background content is not inert, do **not** claim `aria-modal`; instead use a disclosure with explicit focus movement/restore and document the limitation.
- Add refs for the toggle and menu; store the previously focused element; move focus into the menu on open; trap Tab/Shift+Tab within the menu/toggle cycle; close on Escape and return focus to the toggle; close on route change and move focus to the new page’s main/h1; close and move focus appropriately on viewport resize to desktop.
- Add `inert` to `<main>` and `<footer>` while the menu is open, and ensure non-menu header controls are either in the trapped cycle or inert. Native `<dialog>` would handle this more robustly, but it is a larger layout/semantics change.
- Scope `.mobile-nav.is-open { display: block; }` inside the mobile media query (or close state on breakpoint change) so an open menu cannot remain visible at desktop widths.

### 1.3 Current focus/ARIA observations used by this plan

- Skip link: first Tab -> `a.skip-link`; Enter -> hash `#main`, active `BODY`, `main.tabIndex = -1`, `scrollY = 0`.
- Mobile open: `aria-expanded="true"`, menu `display: block`; no `role`/`aria-modal` on `#mobile-nav`.
- Shift+Tab from the first mobile link -> toggle button.
- Escape from the first mobile link -> menu `display: none`, active `BODY`.
- Menu link navigation -> pathname `/about/`, menu closed, active `BODY`.
- Resize to 1024 while open -> mobile menu `display: block`, toggle `display: none`, desktop nav `display: flex`, active `BODY`.

These observations are from the current build and are the basis for the tests below.

---

## 2. Relevant current code references

| Area | File | Lines / details |
|---|---|---|
| Skip link | `04-portfolio/sarwanlabs/app/layout.tsx` | `20-24`: anchor `href="#main"`; `<main id="main">` without `tabIndex`. |
| Global focus style | `04-portfolio/sarwanlabs/app/globals.css` | `44-47`: `:focus-visible` for links/buttons/inputs; `186-192`: mobile nav display rules; `221`: `main` base; `613-638`: desktop nav/toggle/mobile nav breakpoint. |
| Mobile menu | `04-portfolio/sarwanlabs/components/site-header.tsx` | `17-32`: state, pathname close, Escape only; `57-67`: toggle; `71-95`: menu markup with no dialog/modal/focus management. |
| Navigation data | `04-portfolio/sarwanlabs/lib/navigation.ts` | `1-17`: primary/utility links and CTA. |
| Tests | `04-portfolio/sarwanlabs/package.json` | Scripts: `typecheck`, `test` (Vitest); no Playwright/browser dependency. |
| Existing tests | `tests/*.test.ts` | Pure/integration/privacy/navigation tests; no DOM focus or keyboard traversal. |
| CI | `.github/workflows/sarwanlabs-ci.yml` | Typecheck/test/build/static export; no browser accessibility job currently. |
| Review evidence | `review-output/phase-1/TEST_EVIDENCE.md`, `CODE_REVIEW_FINDINGS.md` | Prior 12/13 keyboard result and the two medium findings. |

The existing Vitest suite cannot verify these behaviors: it does not mount the app, simulate keyboard events, or inspect `document.activeElement`. A browser-based test is required.

---

## 3. Proposed implementation approach

### 3.1 Decision: existing structure vs native `<dialog>`

Recommendation for the smallest scoped fix: **keep the existing header/inline mobile panel and add explicit focus management**. This preserves the current visual pattern, desktop layout, and the smallest diff.

Native `<dialog>` is the stronger primitive if the product accepts a true modal overlay (top layer, backdrop, background inert, scroll lock). It provides focus containment, Escape handling, and focus restoration with less custom code. However, converting the inline header panel to a modal dialog is a larger layout/state/CSS change and changes the announced role from navigation disclosure to modal dialog. Use native `<dialog>` only if the design accepts that modal behavior; otherwise do not use `aria-modal` on a non-modal inline panel.

Recommended path:

1. Skip link: `tabIndex={-1}` + visible focus style; no dialog.
2. Mobile menu: existing structure + focus containment, with `inert` on main/footer and careful ARIA; native `<dialog>` as the fallback/alternative if a modal overlay is chosen.
3. Add browser tests before/after the implementation to prove focus behavior.

### 3.2 Skip-link implementation

- Change `app/layout.tsx` line 24 to `<main id="main" tabIndex={-1}>{children}</main>`.
- Add `main:focus-visible` CSS with a visible outline/indicator. Consider `scroll-margin-top` if a sticky header overlaps the target.
- Keep the skip link as the first focusable element and keep `href="#main"`.
- Do not add a focus handler unless testing shows the browser/AT still fails after `tabIndex={-1}`.

Expected behavior:

- First Tab -> skip link.
- Enter/Activate -> hash `#main`; active element is `<main id="main">`; focus indicator visible; normal Tab sequence still starts after the header/brand, not at main again.
- Screen reader announces/moves to the main landmark.

### 3.3 Mobile menu implementation

State/effects:

- Add `useRef` for the toggle and menu.
- Add a `closeMenu(options)` function that:
  - sets `open=false`,
  - restores focus only when appropriate (toggle, new page main/h1, or desktop nav/brand),
  - cleans up any temporary inert/attributes.
- On open:
  - store `document.activeElement` (expected toggle),
  - set `open=true`,
  - after paint (e.g. `requestAnimationFrame`/effect), focus the first menu link (or the CTA if no links).
- On route change:
  - close the menu,
  - if focus was inside the menu or on `BODY`, move focus to the new page’s `<main>` (which will be focusable via `tabIndex={-1}`) or its `<h1>`; avoid focusing the closed menu/toggle.
- On viewport change:
  - use `matchMedia('(max-width: 900px)')`; when crossing to desktop while open, close the menu and move focus to the desktop primary nav/brand if focus was inside the menu/toggle.
  - when crossing back to mobile, keep the menu closed; do not restore an open state unexpectedly.
  - scope `.mobile-nav.is-open { display: block; }` inside the mobile media query so the CSS cannot leave the panel visible at desktop even if state lags.

Keyboard behavior:

- **Tab:** move to the next focusable item in the trapped set. If focus is on the last item, wrap to the first. If focus somehow leaves the set, pull it back to the first/last appropriate item.
- **Shift+Tab:** move to the previous focusable item. If focus is on the first item, wrap to the last. If focus is outside the set, pull it back.
- Trapped set: toggle + menu links + menu CTA (or a clearly defined menu-only set). The plan should choose one and test it. A consistent cycle is: toggle -> first link -> ... -> CTA -> toggle. On open, focus the first menu link, not the toggle.
- **Escape:** close the menu; if focus is inside the menu/body/toggle, return focus to the toggle. Prevent/default only as needed; do not close on other keys. If the menu is already closed, do nothing.
- **Focus restoration:**
  - Toggle/close button: return focus to the toggle.
  - Route change: return focus to the new page’s main/h1, not the toggle.
  - Viewport resize to desktop: return focus to the desktop nav/brand if the toggle/menu had focus.
  - If focus was outside the menu before opening, restore that element if still visible; otherwise toggle.
- **ARIA/semantics:**
  - Toggle: `aria-expanded={open}`, `aria-controls="mobile-nav"`, accessible name "Open navigation"/"Close navigation" (already present).
  - Menu: if treated as modal, `role="dialog"`, `aria-modal="true"`, `aria-label="Mobile navigation"`; if kept as a disclosure, do not use `aria-modal`; use `aria-label="Mobile navigation"` and the toggle relationship. Do not put `aria-hidden` on the menu while open.
  - Preserve `aria-current` on the active link.
  - Ensure the closed menu is not focusable (`display:none` or `hidden`), and the toggle’s expanded state is accurate.
- **Background inerting:**
  - While open, set `inert` on `<main>` and `<footer>`; if the brand/desktop nav are reachable and outside the trapped set, inert them or include them in the cycle. Native `<dialog>` handles top-layer/inert automatically.
  - Do not use `aria-hidden` on an element containing focus.
- **Mobile usability:**
  - Keep 44px targets; do not change spacing/layout beyond focus/containment.
  - Ensure the menu can be scrolled if long; no scroll lock unless the design becomes a modal overlay.
  - Support keyboard and screen reader; the menu should be reachable in DOM order and not hidden from AT when open.

Native `<dialog>` alternative (if chosen):

- Use `<dialog>` with `showModal()` on open; `onCancel`/`close` handling; `aria-labelledby`/`aria-label`; focus first link; close on route/resize; style the panel and optional backdrop.
- Benefits: top layer, background inert, built-in focus containment/Escape, focus restoration.
- Costs: modal semantics/layout/backdrop/scroll lock, CSS reset, close-button/route handling, potentially larger visual change; test static export/SSR/hydration.
- If `<dialog>` is used, the existing inline `.mobile-nav` display rules and manual trap should be removed/adapted to avoid duplicate behavior.

### 3.4 Test strategy

- Existing Vitest tests: not sufficient; no browser/DOM/focus.
- Add a browser test (Playwright is the established external harness used for review; it is not currently a project dependency). If adding it to the repo, the implementation would also change `package.json`/`package-lock.json` and CI to run the new spec.
- Alternatively, keep the external harness and add a reproducible script; but the task asks whether existing tests can verify reliably. Answer: no; add a committed browser test or a documented external harness with CI.
- Test both 390px mobile and 1024px desktop; test all relevant routes and repeated open/close cycles.
- Include a manual screen-reader pass (NVDA/JAWS/VoiceOver) and a mobile keyboard/switch-access pass; automation cannot fully replace AT semantics.

---

## 4. Exact files that would change

Implementation-pass files (not changed now):

1. `04-portfolio/sarwanlabs/app/layout.tsx`
   - Add `tabIndex={-1}` to `<main id="main">`.
   - No other layout change required for the skip link.

2. `04-portfolio/sarwanlabs/app/globals.css`
   - Add a visible `main:focus-visible` outline/indicator.
   - Scope `.mobile-nav.is-open { display: block; }` inside the `max-width: 900px` media query, or equivalent, so an open state cannot display at desktop.
   - If native `<dialog>` is chosen, add dialog/panel/backdrop styles and remove/adjust the inline display rules.

3. `04-portfolio/sarwanlabs/components/site-header.tsx`
   - Add toggle/menu refs and focus-management state/effects.
   - Add open/close functions with focus restore, route-change handling, and viewport/matchMedia handling.
   - Add Tab/Shift+Tab trap logic and Escape handling.
   - Add dialog/modal ARIA only if the modal path is chosen; otherwise keep disclosure semantics and document the focus-containment approach.
   - Add inert handling for main/footer/non-menu header controls where appropriate.
   - Ensure the closed menu is not focusable and `aria-expanded` is accurate.

4. New test file (if browser tests are added to the repo), e.g. `04-portfolio/sarwanlabs/tests/accessibility.spec.ts`
   - Playwright test for skip-link focus, mobile focus trap, Escape/restore, route-change focus, and resize behavior.
   - If using Playwright, also add `playwright.config.ts` and update `package.json`/`package-lock.json` plus a CI job/script; this is a larger dependency/CI change and should be a separate approved decision.

5. CI (if browser tests are added)
   - `.github/workflows/sarwanlabs-ci.yml`: add a browser/accessibility job or extend the app job with the Playwright command; do not run it in this plan-only task.

6. Optional documentation/changelog
   - Not required for the minimal code fix; if the team records the decision, update the review/plan artifact, not application docs. The current task restricts changes to this plan.

No changes are proposed to `main`, `origin/main`, the existing `feat/integration-api` worktree, the private backup, or Git history.

---

## 5. Test cases to add or update

### Automated browser tests

1. **Skip link focus**
   - Load `/` at 1280×900.
   - Press Tab once; assert active element is `a.skip-link` and it is visible.
   - Press Enter; assert hash is `#main` and `document.activeElement` is `<main id="main">` (not `BODY`).
   - Assert the main target has a visible focus indicator (computed outline/box-shadow or explicit test hook).
   - Repeat on `/case-studies/`, `/projects/`, and `/systems-lab/` to ensure the layout target is consistent.
   - Assert the main target is not in the normal Tab order (Tab from the skip link should not land on main before activation; after activation, the next Tab continues from main content).

2. **Mobile menu opens and contains focus**
   - At 390×844, focus the toggle, press Enter.
   - Assert `aria-expanded="true"`, menu visible, and focus is inside the menu/toggle cycle (first link or defined start).
   - Assert `role`/`aria-modal` matches the chosen semantics; if disclosure, no false `aria-modal`.
   - Tab through every menu link and CTA; assert focus stays in the trapped set and wraps from last to first.
   - Shift+Tab from the first item; assert focus wraps to the last item (or toggle, per chosen cycle) and stays inside.
   - Attempt to Tab/Shift+Tab out; assert focus is pulled back into the set.

3. **Escape and focus restoration**
   - Open, focus the first link, press Escape.
   - Assert menu closes (`display:none`, `aria-expanded="false"`), and focus returns to the toggle (not `BODY`).
   - Repeat with focus on the CTA and with the toggle focused; assert restore behavior.
   - Press Escape when closed; assert no change/error.

4. **Route changes**
   - Open the menu, choose a menu link (e.g. About), wait for navigation.
   - Assert the menu is closed, `aria-expanded="false"`, and focus is on the new page’s main/h1 (not `BODY` and not the closed menu).
   - Repeat for `/projects/`, `/systems-lab/`, and `/resume/` if routing/focus behavior is shared.

5. **Viewport resize**
   - Open the menu at 390px, focus inside it, resize to 1024px.
   - Assert the menu closes/hides, the toggle is hidden, the desktop nav is visible, and focus moves to the desktop nav/brand (not `BODY`/hidden toggle).
   - Resize back to 390px; assert the menu remains closed and is not unexpectedly open.
   - Assert at desktop widths the menu is not visible/focusable when closed or open.

6. **Desktop regression**
   - At 1024px, assert the toggle is hidden, desktop nav visible, menu not visible/focusable, and tab order is unchanged except for the skip-link fix.
   - Assert the skip link still works on desktop.

7. **Accessibility tree/screen-reader semantics**
   - Assert the menu has the chosen role/label/aria-modal state; toggle has `aria-expanded`/`aria-controls`; active link has `aria-current`.
   - Manual NVDA/JAWS/VoiceOver check: focus movement, landmark/role announcement, Escape, route change, and no background browse-mode interference.

### Unit/helpers (optional)

- If focus-trap logic is extracted into a pure helper, add unit tests for wrap-around, empty sets, and focus-outside handling.
- Do not rely on Vitest alone for the browser behavior; the DOM/focus test is required.

### CI

- Add the browser test to CI only after dependency/script/CI changes are approved. The current CI runs typecheck/Vitest/build/static export; it does not run Playwright.

---

## 6. Potential regressions and mitigation

| Risk | Mitigation |
|---|---|
| Focus trap wraps incorrectly or loses focus on close | Test Tab/Shift+Tab from every focusable item, empty menu, toggle-only, and repeated open/close; use a single focus-management helper; assert `document.activeElement` after every action. |
| `inert`/modal semantics not supported in a target browser | Use feature detection/fallback; keep a disclosure fallback; test current Chromium/Firefox/Safari and mobile browsers; do not use `aria-modal` without inert/top-layer. |
| Native `<dialog>` changes layout/backdrop/scroll lock | Treat as a separate design decision; style/position the panel explicitly; test desktop/mobile, scroll, route changes, and static export. If inline design is required, prefer the existing structure. |
| `.mobile-nav.is-open` remains visible at desktop | Scope the display rule inside the mobile media query and close on breakpoint change; test 1024/900/390 and resize while open. |
| Route-change focus moves to the wrong element or toggles hidden | Add a new-page focus target (`main`/`h1` with `tabIndex={-1}`); test client navigation and hard load; avoid focusing hidden elements. |
| Focus restoration after Escape fails when focus is on a link/CTA | Track the invoking toggle, not `document.activeElement`, and explicitly focus it after close; test focus on first link, CTA, and toggle. |
| Screen reader announces a false modal/disclosure | Match `role`/`aria-modal` to actual background inerting/top-layer behavior; manual AT pass; do not overuse `aria-modal`. |
| SSR/hydration/client-only focus code | Keep focus effects client-only; guard `window`/`document`; ensure static export works; test production build, not just dev. |
| Test flakiness with animations/scrolling | Use `requestAnimationFrame`/explicit waits; disable animations/reduced motion in tests where appropriate; assert focus/display, not pixel timing. |
| Desktop layout/tab order changes | Add desktop regression tests; only apply mobile logic under the mobile breakpoint; verify skip link and nav. |
| Mobile keyboard/switch access | Test keyboard-only, screen reader, and mobile assistive tech; keep 44px targets and visible focus. |

---

## 7. Acceptance criteria

The remediation is accepted only when all of the following are true:

1. **Skip link**
   - First Tab focuses the skip link; activation moves focus to `<main id="main">` (not `BODY`).
   - The main target is programmatically focusable via `tabIndex={-1}` and not in the normal Tab sequence.
   - A visible focus indicator is present on the main target.
   - The skip link works on multiple routes; normal tab order is not polluted.

2. **Mobile menu**
   - Opening via keyboard/click moves focus into the menu/toggle cycle; focus does not remain on the toggle when the menu is open (unless the chosen design explicitly starts there).
   - Tab/Shift+Tab stay within the trapped set and wrap correctly.
   - Escape closes the menu and returns focus to the toggle (or the defined restore target), never leaves focus on `BODY`.
   - Route changes close the menu and move focus to the new page’s main/h1, not `BODY`.
   - Resizing to desktop closes/hides the menu, hides the toggle, shows the desktop nav, and moves focus appropriately; the mobile panel is not visible/focusable at desktop.
   - `aria-expanded`/`aria-controls` are accurate; the menu has the correct role/label/modal semantics for the chosen approach; closed menu is not focusable.
   - Background content is inert/top-layer where `aria-modal` is claimed; no false modal semantics for a non-modal inline panel.
   - Desktop layout/tab order is unchanged apart from the skip-link fix.

3. **Automated verification**
   - New browser tests pass in CI (or the approved external harness) at 390×844 and 1024×900, on multiple routes, including repeated open/close and resize.
   - Existing typecheck/tests/build/static-export checks pass.
   - No new console errors, failed links, or layout overflow.
   - The existing Vitest suite remains green; browser tests are not claimed as Vitest coverage.

4. **Manual/AT verification**
   - Screen-reader pass confirms focus movement, roles/labels, Escape, route-change focus, and no background interference.
   - Mobile keyboard/switch-access pass confirms containment and restoration.
   - No pixel/layout regression; the fix is scoped to focus/containment.

5. **Process**
   - Only the approved implementation files change; no commits/pushes/PRs/merges/history rewrites without separate authorization.
   - The plan and any follow-up diff/tests are reviewed before merge.

No fixes have been applied in this pass. This plan is ready for approval and a separate implementation decision.