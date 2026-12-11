import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class InvoicesPage extends BasePage {
  private readonly pageHeading: Locator;
  private readonly invoicesTable: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole("heading", { name: /Invoices/i });
    this.invoicesTable = page.locator("table");
  }

  async verifyPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/account\/invoices$/);
    await expect(this.pageHeading).toBeVisible();
  }

  async verifyInvoiceListed(
    invoiceNumber: string,
    expectedAddress: string,
    expectedTotal: number,
  ): Promise<void> {
    const invoiceRow = this.invoicesTable.locator("tbody tr", {
      hasText: invoiceNumber,
    });
    await expect(invoiceRow).toBeVisible();
    await expect(invoiceRow).toContainText(expectedAddress);
    await expect(invoiceRow).toContainText(expectedTotal.toFixed(2));
  }
}
