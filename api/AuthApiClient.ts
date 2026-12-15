import { expect } from "@playwright/test";
import { APIRequestContext, APIResponse } from "@playwright/test";
import { RegisterUserPayload } from "../test-data/user.types";
import { LoginResponseSchema } from "../test-data/api.schemas";

export class AuthApiClient {
  private readonly baseUrl =
    process.env.API_BASE_URL || "https://api.practicesoftwaretesting.com";
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async registerUser(payload: RegisterUserPayload): Promise<APIResponse> {
    return await this.request.post(`${this.baseUrl}/users/register`, {
      data: payload,
    });
  }

  async getCurrentUser(token: string): Promise<Record<string, unknown>> {
    const response = await this.request.get(`${this.baseUrl}/users/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    expect(response.ok()).toBeTruthy();
    return await response.json();
  }

  async loginAndGetToken(email: string, password: string): Promise<string> {
    const response = await this.request.post(`${this.baseUrl}/users/login`, {
      data: { email, password },
    });
    if (!response.ok()) {
      throw new Error(
        `Login failed (${response.status()}): ${await response.text()}`,
      );
    }
    // Runtime contract validation: throws immediately if JSON shape violates schema
    const validatedBody = LoginResponseSchema.parse(await response.json());
    return validatedBody.access_token;
  }

  async loginRaw(email: string, password: string): Promise<APIResponse> {
    return await this.request.post(`${this.baseUrl}/users/login`, {
      data: { email, password },
    });
  }

  async getCurrentUserRaw(token?: string): Promise<APIResponse> {
    return await this.request.get(`${this.baseUrl}/users/me`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
  }
}
