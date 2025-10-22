import { apiClient } from './api';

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

class AuthService {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    return apiClient.post<LoginResponse>('/api/user-management/auth/login', credentials);
  }

  storeTokens(tokens: TokenStorage, rememberMe: boolean = true): void {
    if (typeof window === 'undefined') return;

    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem('access_token', tokens.access_token);
    storage.setItem('refresh_token', tokens.refresh_token);
    storage.setItem('isAuthenticated', 'true');
  }

  getStoredTokens(): TokenStorage | null {
    if (typeof window === 'undefined') return null;

    const accessToken = localStorage.getItem('access_token') || sessionStorage.getItem('access_token');
    const refreshToken = localStorage.getItem('refresh_token') || sessionStorage.getItem('refresh_token');

    if (!accessToken || !refreshToken) return null;

    return {
      access_token: accessToken,
      refresh_token: refreshToken,
    };
  }

  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('isAuthenticated') === 'true' || sessionStorage.getItem('isAuthenticated') === 'true';
  }

  logout(): void {
    if (typeof window === 'undefined') return;

    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('isAuthenticated');
    sessionStorage.removeItem('access_token');
    sessionStorage.removeItem('refresh_token');
    sessionStorage.removeItem('isAuthenticated');
  }

  async refreshToken(): Promise<LoginResponse> {
    const tokens = this.getStoredTokens();
    if (!tokens) {
      throw new Error('No refresh token available');
    }

    return apiClient.post<LoginResponse>('/api/user-management/auth/refresh', {
      refresh_token: tokens.refresh_token,
    });
  }
}

// Export singleton instance
export const authService = new AuthService();

// Export individual methods for convenience
export const { login, storeTokens, getStoredTokens, isAuthenticated, logout, refreshToken } = authService;
