import { expect, test } from "@playwright/test";

test("about page renders the hero, banner and writing sections", async ({
  page,
}) => {
  await page.goto("/about");

  await expect(
    page.getByRole("heading", { level: 1, name: /^Hi, I'm/ }),
  ).toBeVisible();
  await expect(page.locator(".about-hero")).toBeVisible();
  await expect(page.locator(".about-banner")).toBeVisible();
  // banner always renders (image or graph-paper fallback):
  await expect(
    page.locator(".about-banner-media, .about-banner-media--fallback"),
  ).toBeVisible();
  const hero = page.locator(".about-hero");
  await expect(
    hero.getByRole("link", { name: "View projects" }),
  ).toBeVisible();
  await expect(hero.getByRole("link", { name: "Contact" })).toBeVisible();
  await expect(
    hero.getByRole("link", { name: "Get to know more about me" }),
  ).toHaveAttribute("href", "#about-me");
  await expect(
    page.getByRole("heading", { name: "Have a look at my writing." }),
  ).toBeAttached();
});

test("about sections are visible without scrolling under reduced motion", async ({
  browser,
}) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/about");
  // Scroll-reveal is skipped, so sections below the fold are already opaque:
  await expect
    .poll(async () =>
      page
        .locator(".about-reveal")
        .last()
        .evaluate((el) => getComputedStyle(el).opacity),
    )
    .toBe("1");
  await context.close();
});
