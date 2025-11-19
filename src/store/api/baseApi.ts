import { fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { parseValidationMessages, createError, AppError } from '@/utils/errors/appErrors'
import { SYSTEM_ERRORS } from '@/utils/errors/registry'
import { authService } from '@/services/auth'
import type { FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query'
import type { RootState } from '@/store'

// Base URL configuration (same as api.ts)
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://freenetstaging.lotustel.ir';

// Check if running locally (must be both development mode AND localhost)
const isRunningLocally = (): boolean => {
  if (process.env.NODE_ENV !== 'development') {
    return false;
  }
  
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    return hostname === 'localhost' || hostname === '127.0.0.1';
  }
  
  return true;
};

const API_BASE_URL = isRunningLocally()
  ? '/api/proxy'  // Use Next.js proxy only when running locally
  : BASE_URL;      // Use direct URL in production/staging


// Helper function to create baseQuery with custom baseUrl
const createBaseQuery = (baseUrl?: string) => {
    return fetchBaseQuery({
        baseUrl: baseUrl || API_BASE_URL,
        // credentials: 'include',
        prepareHeaders: (headers, { getState }) => {
            // headers.set('Content-Type', 'application/json; charset=utf-8')
            // headers.set('Accept', 'application/json; charset=utf-8')

            // Try to get token from Redux store first
            const state = getState() as RootState;
            let token: string | null = null;
            
            if (state.auth?.access_token) {
                token = state.auth.access_token;
            } else if (typeof window !== 'undefined') {
                // Fallback to localStorage/sessionStorage for backward compatibility
                token = localStorage.getItem('access_token') || sessionStorage.getItem('access_token');
            }

            if (token) {
                headers.set('Authorization', `Bearer ${token}`)
            }

            return headers
        },
    })
}

const baseQuery = createBaseQuery()

interface BackendErrorData {
    key?: string;
    message?: string | string[];
    extra?: unknown;
}

// Enhanced baseQuery with 401 logout handling and response formatting
// Can accept optional baseUrl parameter - if not provided, uses default API_BASE_URL
export const baseQueryWithReauth = (baseUrl?: string) => {
    const query = baseUrl ? createBaseQuery(baseUrl) : baseQuery;
    
    return async (
        args: string | FetchArgs,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        api: any,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        extraOptions: any
    ) => {
        const result = await query(args, api, extraOptions)

        if (result.error && result.error.status === 401) {
            // Clear tokens and redirect to login
            authService.logout();
            // Redirect to login page if in browser
            if (typeof window !== 'undefined') {
                window.location.href = '/login';
            }
        }
        let appError: AppError | null = null
        // Format response similar to handleApiError
        try {
            if (result.error) {
                const error = result.error as FetchBaseQueryError
                const status = error.status
                const data = error.data as BackendErrorData
                let fieldErrors: Record<string, unknown> = {}
                if (typeof status === 'string') {
                    if (status === SYSTEM_ERRORS.FETCH_ERROR.key) {
                        throw createError(SYSTEM_ERRORS.FETCH_ERROR.key, SYSTEM_ERRORS.FETCH_ERROR.message)
                    } else {
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        const errorMessage = (error as any).error || 'Unknown error';
                        throw createError(SYSTEM_ERRORS.UNKNOWN.key, `app error: report to developer: ${status}, ${errorMessage}`)
                    }
                } else if (status === 400) {
                    if (Array.isArray(data.message)) {
                        fieldErrors = parseValidationMessages(data.message as string[])
                        throw createError(
                            SYSTEM_ERRORS.VALIDATION_ERROR.key,
                            SYSTEM_ERRORS.VALIDATION_ERROR.message,
                            {
                                backend: {
                                    fieldErrors: fieldErrors
                                }
                            })
                    } else if (data.key) {
                        throw createError(
                            SYSTEM_ERRORS.BUSINESS_ERROR.key,
                            (data.message as string) || SYSTEM_ERRORS.BUSINESS_ERROR.message,
                            {
                                backend: {
                                    key: data.key,
                                    message: data.message,
                                    extra: data.extra
                                }
                            }
                        )
                    } else {
                        throw createError(SYSTEM_ERRORS.UNKNOWN.key, ((data.message as string) || 'An unexpected error occurred') + ' code=3')
                    }
                } else if (status === 401) {
                    throw createError(SYSTEM_ERRORS.UNAUTHORIZED.key, SYSTEM_ERRORS.UNAUTHORIZED.message)
                } else if (status >= 500) {
                    throw createError(SYSTEM_ERRORS.INTERNAL_SERVER_ERROR.key, SYSTEM_ERRORS.INTERNAL_SERVER_ERROR.message)
                } else {
                    throw createError(SYSTEM_ERRORS.UNKNOWN.key, ((data.message as string) || 'An unexpected error occurred') + ' code=4')
                }
            }
        } catch (error) {
            // Avoid throwing here to preserve full error shape for UI; defer to finally
            appError = (error as AppError).name === 'AppError'
                ? (error as AppError)
                : createError(SYSTEM_ERRORS.UNKNOWN.key, 'An unexpected error occurred code=1')
        } finally {
            if (appError) {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                result.error = appError as any
            }
        }
        return result
    }
}
