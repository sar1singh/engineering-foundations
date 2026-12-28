import { expect, test, type Page } from "@playwright/test";

const backgroundSelectors = [
  "#main",
  "footer",
  ".brand",
  "a.skip-link",
  ".site-nav",
  ".nav-cta",
];

async function openMenu(page: Page) {
  const toggle = page.locator(".nav-toggle");
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#mobile-nav a").first()).toBeFocused();
}

async function expectBackgroundInert(page: Page, inert: boolean) {
  for (const selector of backgroundSelectors) {
    expect(
      await page.locator(selector).evaluate((el) => el.hasAttribute("inert")),
      selector,
    ).toBe(inert);
  }
}

async function visibleBackgroundFocusables(page: Page) {
  return page.evaluate(() => {
    const trap = new Set(
      Array.from(
        document.querySelectorAll(
          ".nav-toggle, #mobile-nav a, #mobile-nav .btn",
        ),
      ),
    );
    return Array.from(
      document.querySelectorAll("a[href], button:not([disabled])"),
    )
      .filter(
        (el) =>
          el instanceof HTMLElement &&
          !trap.has(el) &&
          el.offsetParent !== null,
      )
      .map((el) => {
        const html = el as HTMLElement;
        return {
          tag: html.tagName,
          text: html.textContent?.trim().slice(0, 40) ?? "",
          inert: html.inert || html.closest("[inert]") !== null,
        };
      });
  });
}

test.describe("mobile accessibility", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("skip link moves focus to main", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.locator("a.skip-link")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#main")).toBeFocused();
    await expect(page).toHaveURL(/#main$/);
    const outline = await page
      .locator("#main")
      .evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(outline).not.toBe("none");
  });

  test("opens with focus movement and correct toggle semantics", async ({
    page,
  }) => {
    await page.goto("/");
    const toggle = page.locator(".nav-toggle");
    await expect(toggle).toHaveAttribute("aria-controls", "mobile-nav");
    await expect(toggle).toHaveAccessibleName("Open navigation");
    await openMenu(page);
    await expect(page.locator("#mobile-nav")).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(toggle).toHaveAccessibleName("Close navigation");
  });

  test("contains Tab/Shift+Tab and wraps at both ends", async ({ page }) => {
    await page.goto("/");
    const toggle = page.locator(".nav-toggle");
    const first = page.locator("#mobile-nav a").first();
    const second = page.locator("#mobile-nav a").nth(1);
    const cta = page.locator("#mobile-nav .btn").last();

    await openMenu(page);
    await first.focus();
    await page.keyboard.press("Tab");
    await expect(second).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(first).toBeFocused();

    await first.focus();
    await page.keyboard.press("Shift+Tab");
    await expect(toggle).toBeFocused();

    await toggle.focus();
    await page.keyboard.press("Shift+Tab");
    await expect(cta).toBeFocused();

    await cta.focus();
    await page.keyboard.press("Tab");
    await expect(toggle).toBeFocused();
  });

  test("Escape closes, restores focus, and cleans inert background", async ({
    page,
  }) => {
    await page.goto("/");
    const toggle = page.locator(".nav-toggle");
    await openMenu(page);
    await page.locator("#mobile-nav a").first().focus();
    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();
    await expect(page.locator("#mobile-nav")).toBeHidden();
    await expectBackgroundInert(page, false);
  });

  test("toggle close cleans inert background and keeps focus on toggle", async ({
    page,
  }) => {
    await page.goto("/");
    const toggle = page.locator(".nav-toggle");
    await openMenu(page);
    await expectBackgroundInert(page, true);
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();
    await expect(page.locator("#mobile-nav")).toBeHidden();
    await expectBackgroundInert(page, false);
  });

  test("route changes close the menu, clean inert, and focus the new main", async ({
    page,
  }) => {
    await page.goto("/");
    for (const href of ["/about/", "/projects/"]) {
      await page.goto("/");
      await openMenu(page);
      await page.locator(`#mobile-nav a[href="${href}"]`).click();
      await expect(page).toHaveURL(
        new RegExp(`${href.replace(/\//g, "\\/")}$`),
      );
      await expect(page.locator("#main")).toBeFocused();
      await expect
        .poll(() => page.evaluate(() => document.activeElement?.id))
        .toBe("main");
      await expect(page.locator(".nav-toggle")).toHaveAttribute(
        "aria-expanded",
        "false",
      );
      await expectBackgroundInert(page, false);
    }
  });

  test("resizing to desktop and back updates state, focus, and inert cleanup", async ({
    page,
  }) => {
    await page.goto("/");
    await openMenu(page);
    await page.setViewportSize({ width: 1024, height: 900 });

    await expect(page.locator("#mobile-nav")).toBeHidden();
    await expect(page.locator(".nav-toggle")).toBeHidden();
    await expect(page.locator(".site-nav")).toBeVisible();
    await expect(page.locator(".nav-toggle")).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    await expect(page.locator(".site-nav a").first()).toBeFocused();

    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator("#mobile-nav")).toBeHidden();
    await expect(page.locator(".nav-toggle")).toBeVisible();
    await expect(page.locator(".nav-toggle")).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  test("skip link and other background focusables cannot receive focus while open", async ({
    page,
  }) => {
    await page.goto("/");
    const first = page.locator("#mobile-nav a").first();
    await openMenu(page);
    await first.focus();

    const outside = await visibleBackgroundFocusables(page);
    expect(outside.length).toBeGreaterThan(0);
    for (const element of outside) {
      expect(element.inert, `${element.tag}: ${element.text}`).toBe(true);
    }

    await page.locator("a.skip-link").focus();
    await expect(first).toBeFocused();
    await page.locator(".brand").focus();
    await expect(first).toBeFocused();
  });

  test("inert background and no modal semantics", async ({ page }) => {
    await page.goto("/");
    await openMenu(page);
    await expectBackgroundInert(page, true);
    expect(
      await page
        .locator("#mobile-nav")
        .evaluate((el) => el.hasAttribute("aria-modal")),
    ).toBe(false);
    expect(
      await page
        .locator("#mobile-nav")
        .evaluate((el) => el.getAttribute("role") === "dialog"),
    ).toBe(false);
  });

  test("preserves 44px interaction targets", async ({ page }) => {
    await page.goto("/");
    await openMenu(page);
    const heights = await page
      .locator("#mobile-nav a, #mobile-nav .btn, .nav-toggle")
      .evaluateAll((els) =>
        els.map((el) => Math.round(el.getBoundingClientRect().height)),
      );
    expect(heights.length).toBeGreaterThan(0);
    for (const height of heights) {
      expect(height).toBeGreaterThanOrEqual(44);
    }
  });

  test("tap opens and navigates with focus restoration", async ({ page }) => {
    await page.goto("/");
    const toggle = page.locator(".nav-toggle");
    await page.tap(".nav-toggle");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#mobile-nav")).toBeVisible();
    await page.tap('#mobile-nav a[href="/about/"]');
    await expect(page).toHaveURL(/\/about\/$/);
    await expect(page.locator("#main")).toBeFocused();
    await expect(page.locator(".nav-toggle")).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    await expectBackgroundInert(page, false);
  });

  test("repeated open/close cycles remain stable", async ({ page }) => {
    await page.goto("/");
    const toggle = page.locator(".nav-toggle");
    for (let index = 0; index < 3; index += 1) {
      await openMenu(page);
      await expect(page.locator("#mobile-nav a").first()).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(toggle).toBeFocused();
      await expect(toggle).toHaveAttribute("aria-expanded", "false");
      await expectBackgroundInert(page, false);
    }
  });

  test("active link keeps aria-current", async ({ page }) => {
    await page.goto("/about/");
    await openMenu(page);
    await expect(page.locator('#mobile-nav a[href="/about/"]')).toHaveAttribute(
      "aria-current",
      "page",
    );
  });
});

test.describe("desktop accessibility", () => {
  test.use({ viewport: { width: 1024, height: 900 } });

  test("skip link works and desktop navigation is active", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".nav-toggle")).toBeHidden();
    await expect(page.locator("#mobile-nav")).toBeHidden();
    await expect(page.locator(".site-nav")).toBeVisible();

    await page.keyboard.press("Tab");
    await expect(page.locator("a.skip-link")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#main")).toBeFocused();
    await expect(page).toHaveURL(/#main$/);
  });

  test("desktop menu is hidden and not focusable", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".nav-toggle")).toBeHidden();
    await expect(page.locator("#mobile-nav")).toBeHidden();
    const count = await page.locator("#mobile-nav a").count();
    expect(count).toBeGreaterThan(0);
    for (const link of await page.locator("#mobile-nav a").all()) {
      expect(await link.isVisible()).toBe(false);
    }
  });
});
