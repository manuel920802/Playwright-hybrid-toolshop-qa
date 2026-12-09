import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AccountPage extends BasePage {
  private readonly myAccountLink: Locator;
  private readonly pageHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.myAccountLink = page.getByRole("link", { name: "My account" });
    this.pageHeading = page.getByRole("heading", { level: 1 });
  }

  private getUserMenu(fullName: string): Locator {
    return this.page.getByRole("menuitem", { name: fullName });
  }

  async verifyUserLoggedIn(fullName: string): Promise<void> {
    await expect(this.getUserMenu(fullName)).toBeVisible();
  }

  async openMyAccount(fullName: string): Promise<void> {
    await this.getUserMenu(fullName).click();
    await this.myAccountLink.click();
  }

  async verifyPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/account$/);
    await expect(this.pageHeading).toContainText(/My account/i);
  }
}
