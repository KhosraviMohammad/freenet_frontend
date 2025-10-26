// Base API client configuration and HTTP methods
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://freenetstaging.lotustel.ir';

import { ApiError } from '@/interfaces';

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private getAuthToken(): string | null {
    if (typeof window === 'undefined') return null;
    const token = localStorage.getItem('access_token') || sessionStorage.getItem('access_token');
    console.log('Auth token retrieved:', token ? 'Present' : 'Missing');
    return token;
  }

  private getHeaders(customHeaders: Record<string, string> = {}): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...customHeaders,
    };

    const token = this.getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      let errorData: ApiError;
      try {
        errorData = await response.json();
      } catch {
        errorData = { message: `HTTP ${response.status}: ${response.statusText}` };
      }
      throw errorData;
    }

    try {
      return await response.json();
    } catch {
      return {} as T;
    }
  }

  // __dev
  async get<T>(endpoint: string, customHeaders?: Record<string, string>): Promise<T> {
    console.log('get', `${this.baseURL}${endpoint}`);
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'GET',
      headers: this.getHeaders(customHeaders),
    });

    return this.handleResponse<T>(response);
  }

  async post<T>(endpoint: string, data?: unknown, customHeaders?: Record<string, string>): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      headers: this.getHeaders(customHeaders),
      body: data ? JSON.stringify(data) : undefined,
    });

    return this.handleResponse<T>(response);
  }

  async put<T>(endpoint: string, data?: unknown, customHeaders?: Record<string, string>): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'PUT',
      headers: this.getHeaders(customHeaders),
      body: data ? JSON.stringify(data) : undefined,
    });

    return this.handleResponse<T>(response);
  }

  async patch<T>(endpoint: string, data?: unknown, customHeaders?: Record<string, string>): Promise<T> {
    try {
      const url = `${this.baseURL}${endpoint}`;
      const headers = this.getHeaders(customHeaders);
      
      console.log('PATCH request:', {
        url,
        headers,
        body: data ? JSON.stringify(data) : undefined
      });

      const response = await fetch(url, {
        method: 'PATCH',
        headers: headers,
        body: data ? JSON.stringify(data) : undefined,
      });

      return this.handleResponse<T>(response);
    } catch (error) {
      console.error('Fetch error in PATCH:', error);
      throw {
        message: error instanceof Error ? error.message : 'Failed to fetch',
        cause: error
      };
    }
  }

  async delete<T>(endpoint: string, customHeaders?: Record<string, string>): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'DELETE',
      headers: this.getHeaders(customHeaders),
    });

    return this.handleResponse<T>(response);
  }
}

// Export singleton instance
export const apiClient = new ApiClient(API_BASE_URL);

// Export individual methods for convenience
export const { get, post, put, patch, delete: del } = apiClient;
