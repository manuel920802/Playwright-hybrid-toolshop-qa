import { APIRequestContext, expect } from "@playwright/test";
import { CreateInvoicePayload } from "../test-data/product.types";
import {
  ProductItem,
  ProductListResponseSchema,
  CreateCartResponseSchema,
  InvoiceResponse,
  InvoiceResponseSchema,
} from "../test-data/api.schemas";

export class ProductApiClient {
  private readonly baseUrl =
    process.env.API_BASE_URL || "https://api.practicesoftwaretesting.com";
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async getAvailableProduct(): Promise<ProductItem> {
    const response = await this.request.get(`${this.baseUrl}/products`);
    expect(response.ok()).toBeTruthy();

    // Runtime contract check on catalog items
    const validatedBody = ProductListResponseSchema.parse(
      await response.json(),
    );
    const availableProduct = validatedBody.data.find(
      (item) => item.in_stock && !item.is_rental,
    );

    if (!availableProduct) {
      throw new Error("No in-stock purchasable product found in catalog");
    }
    return availableProduct;
  }

  async createCart(): Promise<string> {
    const response = await this.request.post(`${this.baseUrl}/carts`);
    expect([200, 201]).toContain(response.status());

    // Runtime contract check on cart ID
    const validatedBody = CreateCartResponseSchema.parse(await response.json());
    return validatedBody.id;
  }

  async addItemToCart(cartId: string, productId: string, quantity: number = 1) {
    const response = await this.request.post(
      `${this.baseUrl}/carts/${cartId}`,
      {
        data: {
          product_id: productId,
          quantity,
        },
      },
    );
    expect([200, 201]).toContain(response.status());
  }

  async createInvoice(
    token: string,
    payload: CreateInvoicePayload,
  ): Promise<InvoiceResponse> {
    const response = await this.request.post(`${this.baseUrl}/invoices`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: payload,
    });
    if (![200, 201].includes(response.status())) {
      throw new Error(
        `Create invoice failed (${response.status()}): ${await response.text()}`,
      );
    }
    // Runtime contract check on invoice number format ('INV-...') & numeric total
    return InvoiceResponseSchema.parse(await response.json());
  }
}
