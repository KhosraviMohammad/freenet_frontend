import { apiClient } from './api';
import { LoginRequest, LoginResponse, TokenStorage } from '@/interfaces';
import { getPermissionsFromToken, getRoleFromToken, getUserIdFromToken } from '@/utils/jwt';
import { store } from '@/store';
import { setAuthTokens, setAuthUserData, clearAuth } from '@/store/actions/authActions';

class AuthService {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    return apiClient.post<LoginResponse>('/api/user-management/auth/login', credentials);
  }

  storeTokens(tokens: TokenStorage, rememberMe: boolean = true): void {
    if (typeof window === 'undefined') return;

    // Store in localStorage/sessionStorage for backward compatibility
    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem('access_token', tokens.access_token);
    storage.setItem('refresh_token', tokens.refresh_token);
    storage.setItem('isAuthenticated', 'true');

    // Decode JWT and store permissions
    const permissions = getPermissionsFromToken(tokens.access_token);
    const role = getRoleFromToken(tokens.access_token);
    const userId = getUserIdFromToken(tokens.access_token);

    // Always store permissions, even if empty array, to ensure consistent state
    storage.setItem('user_permissions', JSON.stringify(permissions || []));
    if (role) {
      storage.setItem('user_role', role);
    }
    if (userId) {
      storage.setItem('user_id', userId);
    }

    // Store in Redux store
    store.dispatch(setAuthTokens(tokens));
    store.dispatch(setAuthUserData({
      permissions: permissions || [],
      role: role || null,
      userId: userId || null,
    }));

    // Dispatch custom event to notify components
    window.dispatchEvent(new Event('permissionsUpdated'));
  }

  getStoredTokens(): TokenStorage | null {
    if (typeof window === 'undefined') return null;

    // Try to get from Redux store first
    const state = store.getState();
    if (state.auth?.access_token && state.auth?.refresh_token) {
      return {
        access_token: state.auth.access_token,
        refresh_token: state.auth.refresh_token,
      };
    }

    // Fallback to localStorage/sessionStorage for backward compatibility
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
    
    // Try to get from Redux store first
    const state = store.getState();
    if (state.auth?.isAuthenticated) {
      return true;
    }

    // Fallback to localStorage/sessionStorage for backward compatibility
    return localStorage.getItem('isAuthenticated') === 'true' || sessionStorage.getItem('isAuthenticated') === 'true';
  }

  getPermissions(): string[] {
    if (typeof window === 'undefined') return [];

    // Try to get from Redux store first
    const state = store.getState();
    if (state.auth?.user_permissions && state.auth.user_permissions.length > 0) {
      return state.auth.user_permissions;
    }

    // Fallback to localStorage/sessionStorage for backward compatibility
    const permissions = localStorage.getItem('user_permissions') || sessionStorage.getItem('user_permissions');
    if (!permissions) return [];

    try {
      return JSON.parse(permissions);
    } catch {
      return [];
    }
  }

  getUserRole(): string | null {
    if (typeof window === 'undefined') return null;

    // Try to get from Redux store first
    const state = store.getState();
    if (state.auth?.user_role) {
      return state.auth.user_role;
    }

    // Fallback to localStorage/sessionStorage for backward compatibility
    return localStorage.getItem('user_role') || sessionStorage.getItem('user_role');
  }

  getUserId(): string | null {
    if (typeof window === 'undefined') return null;

    // Try to get from Redux store first
    const state = store.getState();
    if (state.auth?.user_id) {
      return state.auth.user_id;
    }

    // Fallback to localStorage/sessionStorage for backward compatibility
    return localStorage.getItem('user_id') || sessionStorage.getItem('user_id');
  }

  hasPermission(permission: string): boolean {
    const permissions = this.getPermissions();
    return permissions.includes(permission);
  }

  hasAnyPermission(requiredPermissions: string[]): boolean {
    const permissions = this.getPermissions();
    return requiredPermissions.some(p => permissions.includes(p));
  }

  hasAllPermissions(requiredPermissions: string[]): boolean {
    const permissions = this.getPermissions();
    return requiredPermissions.every(p => permissions.includes(p));
  }

  logout(): void {
    if (typeof window === 'undefined') return;

    // Clear Redux store
    store.dispatch(clearAuth());

    // Clear localStorage/sessionStorage for backward compatibility
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('user_permissions');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_id');
    sessionStorage.removeItem('access_token');
    sessionStorage.removeItem('refresh_token');
    sessionStorage.removeItem('isAuthenticated');
    sessionStorage.removeItem('user_permissions');
    sessionStorage.removeItem('user_role');
    sessionStorage.removeItem('user_id');
    // Clear impersonation data on logout
    this.clearImpersonation();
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

  async logoutFromServer(): Promise<{ message: string }> {
    return apiClient.post<{ message: string }>('/auth/logout');
  }

  // Impersonation methods
  storeAdminTokensForImpersonation(): void {
    if (typeof window === 'undefined') return;
    
    const currentTokens = this.getStoredTokens();
    if (!currentTokens) return;

    // Store original admin tokens in the same storage type being used
    const storage = localStorage.getItem('access_token') ? localStorage : sessionStorage;
    storage.setItem('admin_access_token', currentTokens.access_token);
    storage.setItem('admin_refresh_token', currentTokens.refresh_token);
    storage.setItem('isImpersonating', 'true');
  }

  isImpersonating(): boolean {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('isImpersonating') === 'true' || sessionStorage.getItem('isImpersonating') === 'true';
  }

  getAdminTokens(): TokenStorage | null {
    if (typeof window === 'undefined') return null;

    const adminAccessToken = localStorage.getItem('admin_access_token') || sessionStorage.getItem('admin_access_token');
    const adminRefreshToken = localStorage.getItem('admin_refresh_token') || sessionStorage.getItem('admin_refresh_token');

    if (!adminAccessToken || !adminRefreshToken) return null;

    return {
      access_token: adminAccessToken,
      refresh_token: adminRefreshToken,
    };
  }

  switchBackToAdmin(): void {
    if (typeof window === 'undefined') return;

    const adminTokens = this.getAdminTokens();
    if (!adminTokens) return;

    // Restore admin tokens and decode permissions
    const storage = localStorage.getItem('admin_access_token') ? localStorage : sessionStorage;
    storage.setItem('access_token', adminTokens.access_token);
    storage.setItem('refresh_token', adminTokens.refresh_token);
    
    // Decode JWT and restore admin permissions
    const permissions = getPermissionsFromToken(adminTokens.access_token);
    const role = getRoleFromToken(adminTokens.access_token);
    const userId = getUserIdFromToken(adminTokens.access_token);

    // Always store permissions, even if empty array, to ensure consistent state
    storage.setItem('user_permissions', JSON.stringify(permissions || []));
    if (role) {
      storage.setItem('user_role', role);
    }
    if (userId) {
      storage.setItem('user_id', userId);
    }
    
    // Clear impersonation flags
    this.clearImpersonation();

    // Dispatch custom event to notify components
    window.dispatchEvent(new Event('permissionsUpdated'));
  }

  clearImpersonation(): void {
    if (typeof window === 'undefined') return;

    localStorage.removeItem('admin_access_token');
    localStorage.removeItem('admin_refresh_token');
    localStorage.removeItem('isImpersonating');
    sessionStorage.removeItem('admin_access_token');
    sessionStorage.removeItem('admin_refresh_token');
    sessionStorage.removeItem('isImpersonating');
  }
}

// Export singleton instance
export const authService = new AuthService();

// Export individual methods for convenience
export const { 
  login, 
  storeTokens, 
  getStoredTokens, 
  isAuthenticated,
  getPermissions,
  getUserRole,
  getUserId,
  hasPermission,
  hasAnyPermission,
  hasAllPermissions,
  logout, 
  refreshToken, 
  logoutFromServer,
  storeAdminTokensForImpersonation,
  isImpersonating,
  getAdminTokens,
  switchBackToAdmin,
  clearImpersonation
} = authService;
