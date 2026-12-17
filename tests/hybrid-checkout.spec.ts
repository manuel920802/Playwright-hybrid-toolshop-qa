import { test } from "../fixtures/hybrid.fixture";

test(
  "Hybrid E2E: Seed user & shopping cart via API and complete UI checkout",
  { tag: ["@hybrid", "@smoke"] },
  async ({ authenticatedUser, seededCart, checkoutPage }) => {
    // Ensure authenticatedUser fixture runs so JWT is injected alongside seededCart
    void authenticatedUser;

    await test.step("1. Navigate directly to /checkout with API-seeded cart & JWT session", async () => {
      await checkoutPage.navigateTo("/checkout");
      await checkoutPage.verifyPageLoaded();
      await checkoutPage.verifyProductInCart(seededCart.product.name);
    });

    await test.step("2. Complete checkout wizard with pre-hydrated billing address", async () => {
      await checkoutPage.completeCheckoutWithCashOnDelivery();
      await checkoutPage.verifyPaymentSuccess();
    });
  },
);
