import { Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async login(email: string, password: string) {
    await this.page.getByRole("link", { name: "Account" }).click();

    await this.page
      .getByRole("textbox", { name: "Email", exact: true })
      .fill(email);

    await this.page.getByRole("textbox", { name: "Password" }).fill(password);

    await this.page.getByRole("button", { name: "Sign In" }).click();
  }

  async getResultCount() {
    const errorMessage = this.page.getByText("Email/Password you entered is", {
      exact: false,
    });

    await errorMessage.waitFor({ state: "visible" });

    return await errorMessage.count();
  }
}
