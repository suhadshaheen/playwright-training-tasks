import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test.describe("Login Tests", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);

    await loginPage.navigate("/?aka_bypass=5C73514EE7A609054D81DE61DD9CA3D6");
  });

  test("should login successfully", async ({ page }) => {
    await loginPage.login(process.env.TEST_EMAIL!, process.env.TEST_PASSWORD!);

    await expect(
      page.getByRole("link", { name: "Log out of My Account" }),
    ).toBeVisible();
  });

  test("should display an error with invalid credentials", async () => {
    await loginPage.login("wrong@email.com", "WrongPass123!");

    const resultCount = await loginPage.getResultCount();

    expect(resultCount).toBeGreaterThan(0);
  });
});
