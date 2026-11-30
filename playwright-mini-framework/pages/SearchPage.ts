import { Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SearchPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async search(productName: string) {
    const searchInput = this.page.getByRole("searchbox", {
      name: "Search Ballard Designs",
    });

    await searchInput.fill(productName);
    await searchInput.press("Enter");
  }

  async getResultCount(productName: string) {
    return await this.page
      .getByRole("link", {
        name: productName,
        exact: false,
      })
      .count();
  }
}
