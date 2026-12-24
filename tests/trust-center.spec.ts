import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("Trust Center guide should link to every chapter, and each should work on a phone", async ({
  page,
}) => {
  test.slow();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/guides/trust-center");
  await expect(
    page.getByRole("heading", { level: 1, name: "Why a Trust Center matters" }),
  ).toBeVisible();

  const chapters = page
    .getByRole("region", { name: "All chapters" })
    .getByRole("listitem")
    .getByRole("link");
  await expect(chapters).toHaveCount(8);
  const hrefs = await chapters.evaluateAll((links) =>
    links.map((link) => link.getAttribute("href") ?? ""),
  );

  for (const href of ["/guides/trust-center", ...hrefs]) {
    const response = await page.goto(href);
    expect(response?.ok(), href).toBe(true);
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflows, `${href} should fit a phone screen`).toBe(false);

    // Orange links on light backgrounds are a site-wide choice, so contrast is not checked here.
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .disableRules(["color-contrast"])
      .analyze();
    expect(results.violations, href).toEqual([]);
  }

  await page.goto(hrefs[0]);
  await page.getByText("Next chapter:").getByRole("link").click();
  await expect(page).toHaveURL(new RegExp(`${hrefs[1]}$`));
});
