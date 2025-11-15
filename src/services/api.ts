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
      let errorData: ApiError & { statusCode?: number };
      try {
        const text = await response.text();
        errorData = JSON.parse(text);
      } catch {
        errorData = { message: `HTTP ${response.status}: ${response.statusText}` };
      }
      // Always include statusCode in error
      errorData.statusCode = response.status;
      throw errorData;
    }

    try {
      const text = await response.text();
      if (!text || text.trim() === '') {
        console.warn('Empty response body received');
        return {} as T;
      }
      return JSON.parse(text) as T;
    } catch (parseError) {
      console.error('Error parsing response:', parseError);
      throw {
        message: 'خطا در پردازش پاسخ سرور',
        statusCode: response.status,
        parseError: parseError instanceof Error ? parseError.message : 'Unknown parse error'
      };
    }
  }

  async get<T>(endpoint: string, customHeaders?: Record<string, string>): Promise<T> {
    try {
      const url = `${this._baseURL}${endpoint}`;
      console.log('API GET request:', url);
      const response = await fetch(url, {
        method: 'GET',
        headers: this.getHeaders(customHeaders),
      });

      console.log('API GET response status:', response.status, response.statusText);
      return this.handleResponse<T>(response);
    } catch (error) {
      // Handle network errors (fetch failures)
      console.error('Fetch error in GET:', {
        endpoint,
        error,
        errorType: typeof error,
        errorMessage: error instanceof Error ? error.message : String(error)
      });
      const networkError: ApiError & { statusCode?: number } = {
        message: error instanceof Error ? error.message : 'خطا در اتصال به سرور',
        statusCode: 0, // 0 indicates network error
      };
      throw networkError;
    }
  }

  async post<T>(endpoint: string, data?: unknown, customHeaders?: Record<string, string>): Promise<T> {
    try {
      const url = `${this._baseURL}${endpoint}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: this.getHeaders(customHeaders),
        body: data ? JSON.stringify(data) : undefined,
      });

      return this.handleResponse<T>(response);
    } catch (error) {
      console.error('Fetch error in POST:', error);
      const networkError: ApiError & { statusCode?: number } = {
        message: error instanceof Error ? error.message : 'خطا در اتصال به سرور',
        statusCode: 0,
      };
      throw networkError;
    }
  }

  async put<T>(endpoint: string, data?: unknown, customHeaders?: Record<string, string>): Promise<T> {
    try {
      const url = `${this._baseURL}${endpoint}`;
      const response = await fetch(url, {
        method: 'PUT',
        headers: this.getHeaders(customHeaders),
        body: data ? JSON.stringify(data) : undefined,
      });

      return this.handleResponse<T>(response);
    } catch (error) {
      console.error('Fetch error in PUT:', error);
      const networkError: ApiError & { statusCode?: number } = {
        message: error instanceof Error ? error.message : 'خطا در اتصال به سرور',
        statusCode: 0,
      };
      throw networkError;
    }
  }

  async patch<T>(endpoint: string, data?: unknown, customHeaders?: Record<string, string>): Promise<T> {
    try {
      const url = `${this._baseURL}${endpoint}`;
      const headers = this.getHeaders(customHeaders);
      
      const response = await fetch(url, {
        method: 'PATCH',
        headers: headers,
        body: data ? JSON.stringify(data) : undefined,
      });

      return this.handleResponse<T>(response);
    } catch (error) {
      console.error('Fetch error in PATCH:', error);
      const networkError: ApiError & { statusCode?: number } = {
        message: error instanceof Error ? error.message : 'خطا در اتصال به سرور',
        statusCode: 0,
      };
      throw networkError;
    }
  }

  async delete<T>(endpoint: string, customHeaders?: Record<string, string>): Promise<T> {
    try {
      const url = `${this._baseURL}${endpoint}`;
      const response = await fetch(url, {
        method: 'DELETE',
        headers: this.getHeaders(customHeaders),
      });

      return this.handleResponse<T>(response);
    } catch (error) {
      console.error('Fetch error in DELETE:', error);
      const networkError: ApiError & { statusCode?: number } = {
        message: error instanceof Error ? error.message : 'خطا در اتصال به سرور',
        statusCode: 0,
      };
      throw networkError;
    }
  }
}

// Export singleton instance
export const apiClient = new ApiClient(API_BASE_URL);

// Export individual methods for convenience
export const { get, post, put, patch, delete: del } = apiClient;
