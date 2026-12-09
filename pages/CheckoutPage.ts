import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { RegisterUserPayload } from "../test-data/user.types";

export class CheckoutPage extends BasePage {
  private readonly productTitle: Locator;
  private readonly proceedStep1Btn: Locator;
  private readonly proceedStep2Btn: Locator;
  private readonly streetInput: Locator;
  private readonly cityInput: Locator;
  private readonly stateInput: Locator;
  private readonly countrySelect: Locator;
  private readonly postalCodeInput: Locator;
  private readonly proceedStep3Btn: Locator;
  private readonly paymentMethodSelect: Locator;
  private readonly confirmOrderBtn: Locator;
  private readonly successMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.productTitle = page.locator('[data-test="product-title"]');
    this.proceedStep1Btn = page.locator('[data-test="proceed-1"]');
    this.proceedStep2Btn = page.locator('[data-test="proceed-2"]');
    this.countrySelect = page.getByRole("combobox", { name: "Country" });
    this.streetInput = page.locator('[data-test="street"]');
    this.cityInput = page.locator('[data-test="city"]');
    this.stateInput = page.locator('[data-test="state"]');
    this.postalCodeInput = page.locator('[data-test="postal_code"]');
    this.proceedStep3Btn = page.locator('[data-test="proceed-3"]');
    this.paymentMethodSelect = page.locator('[data-test="payment-method"]');
    this.confirmOrderBtn = page.locator('[data-test="finish"]');
    this.successMessage = page.locator('[data-test="payment-success-message"]');
  }

  async verifyPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/checkout$/);
    await expect(this.proceedStep1Btn).toBeVisible();
  }

  async verifyProductInCart(expectedProductName: string): Promise<void> {
    await expect(this.productTitle).toContainText(expectedProductName);
  }

  async completeCheckoutWithCashOnDelivery(): Promise<void> {
    // Step 1: Proceed from Cart Review
    await this.proceedStep1Btn.click();

    // Step 2: Already signed in via injected JWT -> Proceed to Billing Address
    await this.proceedStep2Btn.click();

    // Step 3: Proceed to Payment
    await this.proceedStep3Btn.click();

    // Step 4: Select Cash on Delivery and confirm order
    await this.paymentMethodSelect.selectOption("cash-on-delivery");
    await this.confirmOrderBtn.click();
  }

  async verifyPaymentSuccess(): Promise<void> {
    await expect(this.successMessage).toBeVisible();
    await expect(this.successMessage).toContainText(/Payment was successful/i);
  }
}
