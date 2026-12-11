import { test as base, expect } from "@playwright/test";
import { AuthApiClient } from "../api/AuthApiClient";
import { ProductApiClient } from "../api/ProductApiClient";
import { AccountPage } from "../pages/AccountPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { RegisterUserPayload } from "../test-data/user.types";
import { ProductItem } from "../test-data/product.types";
import crypto from "crypto";
import { InvoicesPage } from "../pages/InvoicesPage";

export type AuthenticatedUser = {
  user: RegisterUserPayload;
  token: string;
};

export type SeededCart = {
  cartId: string;
  product: ProductItem;
};

type HybridFixtures = {
  authApi: AuthApiClient;
  productApi: ProductApiClient;
  authenticatedUser: AuthenticatedUser;
  accountPage: AccountPage;
  checkoutPage: CheckoutPage;
  invoicesPage: InvoicesPage;
  seededCart: SeededCart;
};

export const test = base.extend<HybridFixtures>({
  authApi: async ({ request }, use) => {
    await use(new AuthApiClient(request));
  },
  productApi: async ({ request }, use) => {
    await use(new ProductApiClient(request));
  },
  accountPage: async ({ page }, use) => {
    await use(new AccountPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  invoicesPage: async ({ page }, use) => {
    await use(new InvoicesPage(page));
  },

  authenticatedUser: async ({ page, authApi }, use) => {
    const uniqueId = crypto.randomUUID().slice(0, 8);
    const newUser: RegisterUserPayload = {
      first_name: "Manuel",
      last_name: "Tester",
      address: {
        street: "Williamson Mall",
        house_number: "123",
        city: "Port Celiaport",
        state: "Hawaii",
        country: "CO",
        postal_code: "12343",
      },
      phone: "3001234567",
      dob: "1992-03-20",
      password: `TestPass!${uniqueId}`,
      email: `manuel.qa.${uniqueId}@example.com`,
    };

    // 1. Register user via REST API
    const regResponse = await authApi.registerUser(newUser);
    expect([200, 201]).toContain(regResponse.status());

    // 2. Authenticate via REST API to get real JWT Bearer token
    const token = await authApi.loginAndGetToken(
      newUser.email,
      newUser.password,
    );
    expect(token).toBeTruthy();

    // 3. Inject JWT token into browser localStorage before navigation
    await page.addInitScript((jwtToken) => {
      window.localStorage.setItem("auth-token", jwtToken);
    }, token);

    await use({ user: newUser, token });
  },

  seededCart: async ({ page, productApi }, use) => {
    // 1. Fetch an in-stock product and create a cart via REST API
    const product = await productApi.getAvailableProduct();
    const cartId = await productApi.createCart();
    await productApi.addItemToCart(cartId, product.id, 1);

    // 2. Inject cart_id into browser sessionStorage before page loads
    await page.addInitScript((id) => {
      window.sessionStorage.setItem("cart_id", id);
    }, cartId);

    await use({ cartId, product });
  },
});

export { expect };
