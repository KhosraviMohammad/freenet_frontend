// Base API client configuration and HTTP methods
// Use proxy only when running locally to avoid CORS issues
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://freenetstaging.lotustel.ir';

// Check if running locally (must be both development mode AND localhost)
const isRunningLocally = (): boolean => {
  // Must be in development mode
  if (process.env.NODE_ENV !== 'development') {
    return false;
  }
  
  // If in browser, must be on localhost
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    // Only use proxy when explicitly on localhost or 127.0.0.1
    return hostname === 'localhost' || hostname === '127.0.0.1';
  }
  
  // Server-side: in development mode, assume localhost (since we can't check hostname)
  // This is safe because server-side code in Next.js only runs during build/SSR
  return true;
};

const API_BASE_URL = isRunningLocally()
  ? '/api/proxy'  // Use Next.js proxy only when running locally
  : BASE_URL;      // Use direct URL in production/staging

import { ApiError } from '@/interfaces';

class ApiClient {
  private _baseURL: string;

  constructor(baseURL: string) {
    this._baseURL = baseURL;
  }

  get baseURL(): string {
    return this._baseURL;
  }

  private getAuthToken(): string | null {
    if (typeof window === 'undefined') return null;
    const token = localStorage.getItem('access_token') || sessionStorage.getItem('access_token');
    console.log('Auth token retrieved:', token ? 'Present' : 'Missing');
    return token;
  }

  private getHeaders(customHeaders: Record<string, string> = {}): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json; charset=utf-8',
      'Accept': 'application/json; charset=utf-8',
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
        const text = await response.text();
        errorData = JSON.parse(text);
      } catch {
        errorData = { message: `HTTP ${response.status}: ${response.statusText}` };
      }
      throw errorData;
    }

    try {
      const text = await response.text();
      return JSON.parse(text) as T;
    } catch {
      return {} as T;
    }
  }

  // __dev
  async get<T>(endpoint: string, customHeaders?: Record<string, string>): Promise<T> {
    console.log('get', `${this._baseURL}${endpoint}`);
    const response = await fetch(`${this._baseURL}${endpoint}`, {
      method: 'GET',
      headers: this.getHeaders(customHeaders),
    });

    return this.handleResponse<T>(response);
  }

  async post<T>(endpoint: string, data?: unknown, customHeaders?: Record<string, string>): Promise<T> {
    const response = await fetch(`${this._baseURL}${endpoint}`, {
      method: 'POST',
      headers: this.getHeaders(customHeaders),
      body: data ? JSON.stringify(data) : undefined,
    });

    return this.handleResponse<T>(response);
  }

  async put<T>(endpoint: string, data?: unknown, customHeaders?: Record<string, string>): Promise<T> {
    const response = await fetch(`${this._baseURL}${endpoint}`, {
      method: 'PUT',
      headers: this.getHeaders(customHeaders),
      body: data ? JSON.stringify(data) : undefined,
    });

    return this.handleResponse<T>(response);
  }

  async patch<T>(endpoint: string, data?: unknown, customHeaders?: Record<string, string>): Promise<T> {
    try {
      const url = `${this._baseURL}${endpoint}`;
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
    const response = await fetch(`${this._baseURL}${endpoint}`, {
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
