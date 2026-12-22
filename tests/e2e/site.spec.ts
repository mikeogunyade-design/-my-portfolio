import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
  test(`responsive ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const placeholders: string[] = [];
    page.on("request", (r) => {
      if (/LINKEDIN_URL|PHOTOGRAPH_PATH/.test(r.url()))
        placeholders.push(r.url());
    });
    await page.goto("/");
    await expect(page.locator("h1")).toHaveCount(1);
    for (const theme of ["dark", "light"]) {
      await page.evaluate(
        (t) => (document.documentElement.dataset.theme = t),
        theme,
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
    expect(placeholders).toEqual([]);
    await page.screenshot({
      path: `test-results/home-${width}.png`,
      fullPage: true,
    });
  });
}
test("menu keyboard dismissal and theme persistence", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Toggle navigation" }).click();
  await page.locator("header nav a").first().focus();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Toggle navigation" }),
  ).toBeFocused();
  await expect(page.locator("header nav")).toBeHidden();
  await page.getByRole("button", { name: "Toggle colour theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});
test("projects, gallery, 404 and unavailable CV", async ({ page }) => {
  await page.goto("/");
  for (const slug of ["medara", "chapelflow", "scendey"]) {
    await page.goto("/projects/" + slug);
    await page.getByRole("button", { name: "Enlarge concept" }).click();
    await expect(page.locator("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog")).not.toBeVisible();
  }
  const response = await page.goto("/projects/unknown");
  expect(response?.status()).toBe(404);
  await page.goto("/resume");
  await expect(
    page.getByText("A public CV is not available yet.", { exact: false }),
  ).toBeVisible();
});
test("contact errors preserve message, mocked success", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Please enter your name.")).toBeVisible();
  await page.getByLabel("Name", { exact: true }).fill("Test User");
  await page.getByLabel("Email", { exact: true }).fill("test@example.com");
  await page.getByLabel("Subject", { exact: true }).fill("Test enquiry");
  await page
    .getByLabel("Message", { exact: true })
    .fill("A fictional message for testing.");
  await page.route("**/api/contact", (r) =>
    r.fulfill({ status: 503, json: { error: "Unavailable" } }),
  );
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Direct delivery is unavailable",
  );
  await expect(page.getByLabel("Message", { exact: true })).toHaveValue(
    "A fictional message for testing.",
  );
  await page.unroute("**/api/contact");
  await page.route("**/api/contact", (r) =>
    r.fulfill({ status: 200, json: { ok: true } }),
  );
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("status")).toContainText("Message sent");
});
test("both themes meet automated accessibility checks", async ({ page }) => {
  await page.goto("/");
  for (const theme of ["dark", "light"]) {
    await page.evaluate(
      (t) => (document.documentElement.dataset.theme = t),
      theme,
    );
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(result.violations).toEqual([]);
  }
});
test("Static workflow and no-JS content", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Micheal/ })).toBeVisible();
  await expect(
    page.getByRole("img", { name: /Hospital workflow/ }),
  ).toBeVisible();
  await context.close();
});

test('workbench switches routes by keyboard', async ({page})=>{await page.goto('/');const button=page.getByRole('button',{name:/Chapel/});await button.focus();await page.keyboard.press('Enter');await expect(button).toHaveAttribute('aria-pressed','true');await expect(page.getByRole('img',{name:/Chapel workflow/})).toBeVisible();});
