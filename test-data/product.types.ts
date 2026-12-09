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
