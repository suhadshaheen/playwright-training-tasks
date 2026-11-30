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

test("should add a product to the cart", async ({ page }) => {
  await page.getByRole("link", { name: "Mirrors", exact: true }).click();

  await page
    .getByRole("link", { name: "Lindy Mirror", exact: true })
    .last()
    .click();

  const sizeOption = page.getByRole("radio", { name: '34"' });

  await sizeOption.click();
  await expect(sizeOption).toBeChecked();

  const addToCartButton = page.getByRole("button", {
    name: "Add to Cart",
    exact: true,
  });

  await expect(addToCartButton).toBeEnabled();
  await addToCartButton.click();
  await expect(page.getByText("Items added to cart")).toBeVisible();

  await page
    .getByRole("button", {
      name: "NO THANKS",
      exact: true,
    })
    .click();

  await expect(page.locator(".c-product-card__quantity")).toHaveText("Qty: 1");
});

test("should remove a product from the cart", async ({ page }) => {
  await page.getByRole("link", { name: "Mirrors", exact: true }).click();

  await page
    .getByRole("link", { name: "Lindy Mirror", exact: true })
    .last()
    .click();

  const sizeOption = page.getByRole("radio", { name: '34"' });

  await sizeOption.click();
  await expect(sizeOption).toBeChecked();

  const addToCartButton = page.getByRole("button", {
    name: "Add to Cart",
    exact: true,
  });

  await expect(addToCartButton).toBeEnabled();
  await addToCartButton.click();
  await expect(page.getByText("Items added to cart")).toBeVisible();
  await page
    .getByRole("button", {
      name: "NO THANKS",
      exact: true,
    })
    .click();

  await expect(page.locator(".c-product-card__quantity")).toHaveText("Qty: 1");

  const removeButton = page.locator(".c-product-card__remove-button");

  await expect(removeButton).toBeVisible();
  await removeButton.click();

  await expect(
    page.getByRole("button", { name: /0 items in the cart/i }),
  ).toBeVisible();
});
