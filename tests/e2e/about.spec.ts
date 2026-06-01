import { expect, test } from "@playwright/test";

test("about page renders the photo-narrative sections", async ({ page }) => {
  await page.goto("/about");

  await expect(page.getByRole("heading", { name: "About" })).toBeVisible();
  await expect(page.locator(".about-hero")).toBeVisible();
  await expect(page.locator(".about-banner")).toBeVisible();
  // banner always renders (image or gradient fallback):
  await expect(
    page.locator(".about-banner-media, .about-banner-media--fallback"),
  ).toBeVisible();
  const hero = page.locator(".about-hero");
  await expect(
    hero.getByRole("link", { name: "View projects" }),
  ).toBeVisible();
  await expect(hero.getByRole("link", { name: "Contact" })).toBeVisible();
  // sticky dossier index is gone:
  await expect(page.locator(".about-index")).toHaveCount(0);
  await expect(page.locator(".about-grid")).toHaveCount(0);
});

test("about hover-lift is suppressed under reduced motion", async ({
  browser,
}) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/about");
  const hero = page.locator(".about-hero");
  await hero.hover();
  // transform stays 'none' (no lift) under reduced motion:
  await expect
    .poll(async () => hero.evaluate((el) => getComputedStyle(el).transform))
    .toBe("none");
  await context.close();
});
