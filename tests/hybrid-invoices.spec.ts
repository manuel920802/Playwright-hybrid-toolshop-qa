import { test } from "../fixtures/hybrid.fixture";

test(
  "Hybrid E2E: Create invoice via REST API and verify rendering in UI Invoices table",
  { tag: ["@hybrid", "@smoke"] },
  async ({ authenticatedUser, seededCart, productApi, invoicesPage }) => {
    const { user, token } = authenticatedUser;

    const createdInvoice =
      await test.step("1. Seed completed order via POST /invoices API", async () => {
        return productApi.createInvoice(token, {
          billing_street: user.address.street,
          billing_city: user.address.city,
          billing_state: user.address.state,
          billing_country: user.address.country,
          billing_postal_code: user.address.postal_code,
          payment_method: "cash-on-delivery",
          payment_details: {},
          cart_id: seededCart.cartId,
        });
      });

    await test.step("2. Verify API-generated invoice renders in UI Invoices dashboard", async () => {
      await invoicesPage.navigateTo("/account/invoices");
      await invoicesPage.verifyPageLoaded();

      // 3. Assert backend-generated invoice number, address, and price render in UI
      await invoicesPage.verifyInvoiceListed(
        createdInvoice.invoice_number,
        user.address.street,
        seededCart.product.price,
      );
    });
  },
);
