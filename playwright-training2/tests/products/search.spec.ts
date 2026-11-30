import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/?aka_bypass=5C73514EE7A609054D81DE61DD9CA3D6");
});

test("should search for a product @smoke", async ({ page }) => {
  const searchInput = page.getByRole("searchbox", {
    name: "Search Ballard Designs",
  });

  await searchInput.fill("Lindy Mirror");
  await searchInput.press("Enter");

  await expect(page).toHaveURL(/lindy-mirror\/525901/);

  await expect(
    page.getByRole("heading", { name: "Lindy Mirror" }),
  ).toBeVisible();
});
test("should display a message when no products are found", async ({
  page,
}) => {
  const searchInput = page.getByRole("searchbox", {
    name: "Search Ballard Designs",
  });

  await searchInput.fill("xyznonexistent12345");
  await searchInput.press("Enter");

  await expect(
    page.getByRole("heading", { name: "We’re Sorry" }),
  ).toBeVisible();

  await expect(
    page.getByText(
      /We weren’t able to find any results for "xyznonexistent12345"/,
    ),
  ).toBeVisible();
});
