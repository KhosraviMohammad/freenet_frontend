export interface LoginRequest {
  mobile: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
}

export interface TokenStorage {
  access_token: string;
  refresh_token: string;
}
