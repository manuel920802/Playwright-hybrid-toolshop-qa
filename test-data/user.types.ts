export interface RegisterUserPayload {
  first_name: string;
  last_name: string;
  address: {
    street: string;
    house_number?: string;
    city: string;
    state: string;
    country: string;
    postal_code: string;
  };
  phone: string;
  dob: string;
  password: string;
  email: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}
