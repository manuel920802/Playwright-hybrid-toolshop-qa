export interface ProductItem {
  id: string;
  name: string;
  price: number;
  in_stock: boolean;
  is_rental: boolean;
}

export interface ProductListResponse {
  data: ProductItem[];
}

export interface CreateCartResponse {
  id: string;
}

export interface CreateInvoicePayload {
  billing_street: string;
  billing_city: string;
  billing_state: string;
  billing_country: string;
  billing_postal_code: string;
  payment_method: string;
  payment_details: Record<string, string>;
  cart_id: string;
}

export interface InvoiceResponse {
  id: string;
  invoice_number: string;
  total: number;
}
