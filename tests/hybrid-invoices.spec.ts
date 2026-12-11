import { test } from "../fixtures/hybrid.fixture";

test("Hybrid E2E: Create invoice via REST API and verify rendering in UI Invoices table", async ({
  authenticatedUser,
  seededCart,
  productApi,
  invoicesPage,
}) => {
  const { user, token } = authenticatedUser;

  // 1. Create a completed order/invoice directly via POST /invoices
  const createdInvoice = await productApi.createInvoice(token, {
    billing_street: user.address.street,
    billing_city: user.address.city,
    billing_state: user.address.state,
    billing_country: user.address.country,
    billing_postal_code: user.address.postal_code,
    payment_method: "cash-on-delivery",
    payment_details: {},
    cart_id: seededCart.cartId,
  });

  // 2. Navigate directly to /account/invoices with injected JWT session
  await invoicesPage.navigateTo("/account/invoices");
  await invoicesPage.verifyPageLoaded();

  // 3. Assert backend-generated invoice number, address, and price render in UI
  await invoicesPage.verifyInvoiceListed(
    createdInvoice.invoice_number,
    user.address.street,
    seededCart.product.price,
  );
});
