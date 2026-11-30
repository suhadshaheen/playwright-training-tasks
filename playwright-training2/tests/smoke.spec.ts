import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/?aka_bypass=5C73514EE7A609054D81DE61DD9CA3D6");
});

test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    await page.screenshot({
      path: testInfo.outputPath("failure.png"),
      fullPage: true,
    });
  }
});

test("should display the navigation menu @smoke", async ({ page }) => {
  await expect(
    page.getByRole("link", { name: "Furniture", exact: true }),
  ).toBeVisible();
});

test("should search for a product @smoke", async ({ page }) => {
  const searchBox = page.getByRole("searchbox", {
    name: "Search Ballard Designs",
  });

  await expect(searchBox).toBeVisible();
  await searchBox.fill("sofa");
  await searchBox.press("Enter");
});
test("should access the login page @smoke", async ({ page }) => {
  await page.getByRole("link", { name: "Account" }).click();

  await expect(
    page.getByRole("textbox", { name: "Email", exact: true }),
  ).toBeVisible();

  await expect(page.getByRole("textbox", { name: "Password" })).toBeVisible();
});
test("should load the homepage successfully @smoke", async ({ page }) => {
  await expect(page).toHaveURL(/certwcs\.ballarddesigns\.com/);
  await expect(page).toHaveTitle(/Ballard Designs/i);
});
