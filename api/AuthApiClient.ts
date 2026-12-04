import { APIRequestContext, APIResponse } from "@playwright/test";
import { RegisterUserPayload, LoginResponse } from "../test-data/user.types";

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

  async loginAndGetToken(email: string, password: string): Promise<string> {
    const response = await this.request.post(`${this.baseUrl}/users/login`, {
      data: { email, password },
    });
    if (!response.ok()) {
      throw new Error(
        `Login failed (${response.status()}): ${await response.text()}`,
      );
    }
    const body: LoginResponse = await response.json();
    return body.access_token;
  }
}
