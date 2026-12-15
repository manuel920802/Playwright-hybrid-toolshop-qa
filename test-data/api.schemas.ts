import { z } from "zod";

export const LoginResponseSchema = z.object({
  access_token: z.string().min(10, "JWT access_token must not be empty"),
  token_type: z.string(),
  expires_in: z.number().positive(),
});

export const ProductItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  price: z.number().nonnegative(),
  in_stock: z.boolean(),
  is_rental: z.boolean(),
});

export const ProductListResponseSchema = z.object({
  data: z
    .array(ProductItemSchema)
    .min(1, "Product catalog should not be empty"),
});

export const CreateCartResponseSchema = z.object({
  id: z.string().min(1),
});

export const InvoiceResponseSchema = z.object({
  id: z.string().min(1),
  invoice_number: z.string().startsWith("INV-"),
  total: z.number().nonnegative(),
});

export const UnauthorizedErrorSchema = z
  .object({
    message: z.string().min(1).optional(),
    error: z.string().min(1).optional(),
  })
  .refine((data) => Boolean(data.message || data.error), {
    message: 'Error response must include either a "message" or "error" string',
  });

export const ValidationErrorSchema = z.record(
  z.string(),
  z.array(z.string()).min(1),
);

// Automatically infer TypeScript types directly from the Zod schemas
export type LoginResponse = z.infer<typeof LoginResponseSchema>;
export type ProductItem = z.infer<typeof ProductItemSchema>;
export type ProductListResponse = z.infer<typeof ProductListResponseSchema>;
export type CreateCartResponse = z.infer<typeof CreateCartResponseSchema>;
export type InvoiceResponse = z.infer<typeof InvoiceResponseSchema>;
