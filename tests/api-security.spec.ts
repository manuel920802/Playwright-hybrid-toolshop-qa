import { test, expect } from "../fixtures/hybrid.fixture";
import {
  UnauthorizedErrorSchema,
  ValidationErrorSchema,
} from "../test-data/api.schemas";

test.describe(
  "REST API Security & Negative Contract Suite",
  { tag: "@api" },
  () => {
    test("Rejects unauthenticated access to protected /users/me endpoint with 401", async ({
      authApi,
    }) => {
      const response = await authApi.getCurrentUserRaw();

      expect(response.status()).toBe(401);
      const body = UnauthorizedErrorSchema.parse(await response.json());
      expect(body.message).toMatch(/unauthorized/i);
    });

    test("Rejects invalid or tampered JWT Bearer token with 401", async ({
      authApi,
    }) => {
      const response = await authApi.getCurrentUserRaw(
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.invalid.signature",
      );
      expect(response.status()).toBe(401);
      UnauthorizedErrorSchema.parse(await response.json());
    });

    test("Rejects login with invalid credentials with 401", async ({
      authApi,
      authenticatedUser,
    }) => {
      const response = await authApi.loginRaw(
        authenticatedUser.user.email,
        "WrongPassword999!",
      );

      expect(response.status()).toBe(401);
      const body = UnauthorizedErrorSchema.parse(await response.json());
      expect(body.error ?? body.message).toMatch(/invalid|unauthorized/i);
    });

    test("Rejects duplicate email registration with 409 validation error contract", async ({
      authApi,
      authenticatedUser,
    }) => {
      // Attempt to register the exact same user payload created by the fixture
      const duplicateResponse = await authApi.registerUser(
        authenticatedUser.user,
      );

      expect(duplicateResponse.status()).toBe(409);
      const errors = ValidationErrorSchema.parse(
        await duplicateResponse.json(),
      );

      expect(errors.email[0]).toMatch(/already exists|taken/i);
    });
  },
);
