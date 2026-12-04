import { test as base, expect } from "@playwright/test";
import { AuthApiClient } from "../api/AuthApiClient";
import { RegisterUserPayload } from "../test-data/user.types";

export type AuthenticatedUser = {
  user: RegisterUserPayload;
  token: string;
};

type HybridFixtures = {
  authApi: AuthApiClient;
  authenticatedUser: AuthenticatedUser;
};

export const test = base.extend<HybridFixtures>({
  authApi: async ({ request }, use) => {
    await use(new AuthApiClient(request));
  },

  authenticatedUser: async ({ page, authApi }, use) => {
    const timestamp = Date.now();
    const newUser: RegisterUserPayload = {
      first_name: "Manuel",
      last_name: "Tester",
      address: {
        street: "123 Automation Ave",
        city: "Fresno",
        state: "California",
        country: "US",
        postal_code: "93722",
      },
      phone: "3001234567",
      dob: "1992-03-20",
      password: `TestPass!${timestamp}`,
      email: `manuel.qa.${timestamp}@example.com`,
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
});

export { expect };
