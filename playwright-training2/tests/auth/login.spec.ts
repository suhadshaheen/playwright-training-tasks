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
test("should login successfully @smoke", async ({ page }) => {
  await page.getByRole("link", { name: "Account" }).click();

  await page
    .getByRole("textbox", { name: "Email", exact: true })
    .fill(process.env.TEST_EMAIL!);

  await page
    .getByRole("textbox", { name: "Password" })
    .fill(process.env.TEST_PASSWORD!);

  await page.getByRole("button", { name: "Sign In" }).click();

  await expect(
    page.getByRole("link", { name: "Log out of My Account" }),
  ).toBeVisible();
});
test("should display an error with invalid credentials", async ({ page }) => {
  await page.getByRole("link", { name: "Account" }).click();

  await page
    .getByRole("textbox", { name: "Email", exact: true })
    .fill("wrong@email.com");

  await page.getByRole("textbox", { name: "Password" }).fill("WrongPass123!");

  await page.getByRole("button", { name: "Sign In" }).click();

  await expect(
    page.getByText("Email/Password you entered is", { exact: false }),
  ).toBeVisible();
});
