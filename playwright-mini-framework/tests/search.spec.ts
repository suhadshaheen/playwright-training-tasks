import { test, expect } from "@playwright/test";
import { SearchPage } from "../pages/SearchPage";

test.describe("Product Search Tests", () => {
  let searchPage: SearchPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new SearchPage(page);
    await searchPage.navigate("/?aka_bypass=5C73514EE7A609054D81DE61DD9CA3D6");
  });

  test("should search for a product", async ({ page }) => {
    await searchPage.search("Lindy Mirror");

    await expect(page).toHaveURL(/lindy-mirror\/525901/);

    await expect(
      page.getByRole("heading", { name: "Lindy Mirror" }),
    ).toBeVisible();
  });

  test("should display a message when no products are found", async ({
    page,
  }) => {
    await searchPage.search("xyznonexistent12345");

    await expect(
      page.getByRole("heading", { name: "We’re Sorry" }),
    ).toBeVisible();

    await expect(
      page.getByText(
        /We weren’t able to find any results for "xyznonexistent12345"/,
      ),
    ).toBeVisible();
  });
});
