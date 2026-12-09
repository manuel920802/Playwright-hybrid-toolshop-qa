import { test } from "../fixtures/hybrid.fixture";

test("Hybrid E2E: Seed user & shopping cart via API and complete UI checkout", async ({
  authenticatedUser,
  seededCart,
  checkoutPage,
}) => {
  // Ensure authenticatedUser fixture runs so JWT is injected alongside seededCart
  void authenticatedUser;

  // 1. Jump straight to /checkout with API-seeded cart and JWT session
  await checkoutPage.navigateTo("/checkout");
  await checkoutPage.verifyPageLoaded();

  // 2. Verify the exact product added via API renders in the UI cart table
  await checkoutPage.verifyProductInCart(seededCart.product.name);

  // 3. Complete the 4-step checkout wizard and confirm payment success
  await checkoutPage.completeCheckoutWithCashOnDelivery();
  await checkoutPage.verifyPaymentSuccess();
});
