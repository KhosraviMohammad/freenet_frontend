import { apiClient } from './api';
import { Permission, CreatePermissionRequest, CreatePermissionResponse } from '@/interfaces';
import { authService } from './auth';

const prefix = '/api/user-management';

class PermissionService {
  async createPermission(data: CreatePermissionRequest): Promise<CreatePermissionResponse> {
    return apiClient.post<CreatePermissionResponse>(`${prefix}/permissions`, data);
  }

  async getPermissions(): Promise<Permission[]> {
    return apiClient.get<Permission[]>(`${prefix}/permissions`);
  }

  async getPermission(id: number): Promise<Permission> {
    return apiClient.get<Permission>(`${prefix}/permissions/${id}`);
  }

  async updatePermission(id: number, data: Partial<CreatePermissionRequest>): Promise<Permission> {
    return apiClient.patch<Permission>(`${prefix}/permissions/${id}`, data);
  }

  async deletePermission(id: number): Promise<void> {
    return apiClient.delete<void>(`${prefix}/permissions/${id}`);
  }

  // Helper methods for current user permissions
  getCurrentUserPermissions(): string[] {
    return authService.getPermissions();
  }

  hasPermission(permission: string): boolean {
    return authService.hasPermission(permission);
  }

  hasAnyPermission(permissions: string[]): boolean {
    return authService.hasAnyPermission(permissions);
  }

  hasAllPermissions(permissions: string[]): boolean {
    return authService.hasAllPermissions(permissions);
  }
}

// Export singleton instance
export const permissionService = new PermissionService();

// Export individual methods for convenience
export const { 
  createPermission, 
  getPermissions, 
  getPermission, 
  updatePermission, 
  deletePermission,
  getCurrentUserPermissions,
  hasPermission,
  hasAnyPermission,
  hasAllPermissions
} = permissionService;
