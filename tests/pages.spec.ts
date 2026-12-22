import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = [
  { path: "/security", heading: "Security" },
  { path: "/security-research", heading: "Security Research" },
  { path: "/guides/iso-27001", heading: "ISO 27001 in practice" },
  {
    path: "/guides/iso-27001/risk-assessment",
    heading: "How to run an ISO 27001 risk assessment",
  },
  {
    path: "/guides/iso-27001/annex-a-controls",
    heading: "A guide to the ISO 27001 Annex A controls",
  },
  { path: "/now", heading: "Now" },
  { path: "/projects", heading: "Projects" },
];

for (const { path, heading } of pages) {
  test(`${path} should load without accessibility issues or overflow`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await expect(
      page.getByRole("heading", { level: 1, name: heading, exact: true }),
    ).toBeVisible();

    // Orange links on light backgrounds are a site-wide choice, so contrast is not checked here.
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .disableRules(["color-contrast"])
      .analyze();
    expect(results.violations).toEqual([]);

    await page.setViewportSize({ width: 375, height: 667 });
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflows).toBe(false);
  });
}

test("ISO 27001 guide should link to every chapter in order", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/guides/iso-27001");
  const chapters = page
    .getByRole("region", { name: "All chapters" })
    .getByRole("listitem")
    .getByRole("link");
  await expect(chapters).toHaveCount(8);
  await expect(chapters.first()).toHaveAttribute(
    "href",
    "/guides/iso-27001/scope-and-leadership",
  );

  const hrefs = await chapters.evaluateAll((links) =>
    links.map((link) => link.getAttribute("href") ?? ""),
  );
  for (const href of hrefs) {
    const response = await page.goto(href);
    expect(response?.ok()).toBe(true);
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflows, `${href} should fit a phone screen`).toBe(false);
  }

  await page.goto(hrefs[0]);
  await page.getByText("Next chapter:").getByRole("link").click();
  await expect(page).toHaveURL(/risk-assessment/);
});

test("security research should list security posts", async ({ page }) => {
  await page.goto("/security-research");
  const posts = page.getByTestId("research-posts").getByRole("link");
  expect(await posts.count()).toBeGreaterThanOrEqual(7);
});

test("projects should appear once and be filterable", async ({ page }) => {
  await page.goto("/projects");
  const items = page.locator("#project-list > li");
  const total = await items.count();
  const titles = await items.locator("h2").allTextContents();
  expect(new Set(titles).size).toBe(total);

  await page.getByLabel("Language").selectOption("Rust");
  const visible = page.locator("#project-list > li:visible");
  await expect(visible).toHaveCount(2);
  await expect(page.locator("#project-count")).toHaveText("2 projects");

  await page.getByLabel("Status").selectOption("archived");
  await expect(visible).toHaveCount(0);

  await page.getByLabel("Language").selectOption("");
  await page.getByLabel("Status").selectOption("");
  await expect(visible).toHaveCount(total);
});

test("posts should link to related posts and have their own share image", async ({
  page,
  request,
  baseURL,
}) => {
  await page.goto("/blog/a-history-of-how-we-name-hackers");
  const related = page.getByRole("region", { name: "Related posts" });
  await expect(related.getByRole("link").first()).toBeVisible();

  const image = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  expect(image).toContain("/og/blog/a-history-of-how-we-name-hackers.png");

  const response = await request.get(
    `${baseURL}${new URL(image ?? "").pathname}`,
  );
  expect(response.headers()["content-type"]).toBe("image/png");
});

test("structured data should point to a real profile image", async ({
  page,
  request,
  baseURL,
}) => {
  await page.goto("/");
  const blocks = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  const person = blocks
    .map((block) => JSON.parse(block))
    .find((data) => data["@type"] === "Person");
  const response = await request.get(
    `${baseURL}${new URL(person.image).pathname}`,
  );
  expect(response.ok()).toBe(true);
});
