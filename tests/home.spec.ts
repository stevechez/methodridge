import { expect, test } from "@playwright/test";

for (const width of [390, 1280]) {
  test(`home exposes landmarks and an accessible hero at ${width}px`, async ({ browserName, page }) => {
    await page.setViewportSize({ width, height: 844 });
    expect((await page.goto("/"))?.ok()).toBe(true);

    await expect(page.getByRole("banner")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
    await expect(page.getByRole("img", { name: /Methodridge turns scattered information/ })).toHaveCount(1);

    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    await expect(skipLink).not.toBeInViewport();
    // WebKit's default keyboard settings use Option-Tab to include links.
    await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeInViewport();
    await expect(skipLink).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();
  });
}

test("mobile navigation dismisses on selection and moves focus to the section", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const menu = page.locator(".mobile-navigation");
  const toggle = menu.locator("summary");
  await toggle.click();
  const nav = page.getByRole("navigation", { name: "Mobile navigation" });
  await nav.getByRole("link", { name: "Services" }).click();

  await expect(menu).toHaveJSProperty("open", false);
  await expect(page).toHaveURL(/#services$/);
  await expect(page.locator("#services")).toBeFocused();
  await expect(nav).toBeHidden();
  const heading = page.getByRole("heading", { name: /The work behind/ });
  await expect(heading).toBeInViewport();
  expect((await heading.boundingBox())!.y).toBeGreaterThanOrEqual(68);

  await page.goBack();
  await expect(page).not.toHaveURL(/#services$/);
  await toggle.press("Enter");
  const contact = nav.getByRole("link", { name: "Contact", exact: true });
  await contact.press("Enter");
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator("#contact")).toBeFocused();
  await expect(menu).toHaveJSProperty("open", false);
});

test("short mobile menu fits the viewport and Escape returns focus", async ({ page }) => {
  await page.setViewportSize({ width: 568, height: 320 });
  await page.goto("/");

  const menu = page.locator(".mobile-navigation");
  const toggle = menu.locator("summary");
  await toggle.press("Enter");
  const nav = page.getByRole("navigation", { name: "Mobile navigation" });
  const panel = (await nav.boundingBox())!;
  expect(panel.y + panel.height).toBeLessThanOrEqual(320);

  const lastLink = nav.getByRole("link", { name: "Discuss your project" });
  await lastLink.focus();
  await expect(lastLink).toBeFocused();
  await expect(lastLink).toBeInViewport({ ratio: 0.99 });
  await lastLink.press("Escape");
  await expect(menu).toHaveJSProperty("open", false);
  await expect(toggle).toBeFocused();
});

test("pricing reflows at narrow widths and across the navigation breakpoint", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(async () => { await document.fonts.ready; });

  for (const width of [320, 390, 700, 701, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth), {
      message: `page width at ${width}px`,
    })
      .toBeLessThanOrEqual(width);
    await expect(page.locator(".price-note").first()).toHaveCSS("font-size", "14px");
  }
});

test("native FAQ remains keyboard-operable and contact remains pending", async ({ page }) => {
  await page.goto("/");

  const faq = page.locator(".faq-list details").first();
  const question = faq.locator("summary");
  await question.press("Enter");
  await expect(faq.locator("p")).toBeVisible();
  await question.press("Enter");
  await expect(faq.locator("p")).toBeHidden();

  await expect(page.locator("#contact")).toContainText("not yet active");
  await expect(page.getByRole("contentinfo")).toContainText("Pending setup");
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });

  test("mobile navigation keeps native disclosure and anchor behavior", async ({ page }) => {
    await page.goto("/");
    const toggle = page.locator(".mobile-navigation summary");
    await toggle.click();
    const nav = page.getByRole("navigation", { name: "Mobile navigation" });
    await nav.getByRole("link", { name: "Services" }).click();
    await expect(page).toHaveURL(/#services$/);
    await expect(page.locator("#services")).toBeFocused();
    await toggle.click();
    await expect(nav).toBeHidden();
  });
});

test("heading, pricing and focus colors meet contrast thresholds", async ({ page }) => {
  await page.goto("/");

  const samples = await page.evaluate(() => {
    function luminance(cssColor: string) {
      const weights = [0.2126, 0.7152, 0.0722];
      return cssColor.match(/\d+/g)!.slice(0, 3).reduce((sum, channel, index) => {
        const srgb = Number(channel) / 255;
        const linear = srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
        return sum + linear * weights[index];
      }, 0);
    }

    const samples = [
      { text: "#hero-title em", surface: "body", property: "color", minimum: 3 },
      { text: "#services-title em", surface: "#services", property: "color", minimum: 3 },
      { text: ".price-note", surface: "#pricing", property: "color", minimum: 4.5 },
      { text: ".skip-link", surface: "body", property: "outline-color", minimum: 3 },
    ];
    document.querySelector<HTMLElement>(".skip-link")!.focus();
    return samples.map(({ text, surface, property, minimum }) => {
      const foreground = luminance(getComputedStyle(document.querySelector(text)!).getPropertyValue(property));
      const background = luminance(getComputedStyle(document.querySelector(surface)!).backgroundColor);
      const ratio = (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
      return { text, ratio, minimum };
    });
  });

  for (const { text, ratio, minimum } of samples) {
    expect(ratio, text).toBeGreaterThanOrEqual(minimum);
  }
});
