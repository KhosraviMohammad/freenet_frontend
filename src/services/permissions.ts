import { apiClient } from './api';
import { Permission, CreatePermissionRequest, CreatePermissionResponse } from '@/interfaces';

class PermissionService {
  async createPermission(data: CreatePermissionRequest): Promise<CreatePermissionResponse> {
    return apiClient.post<CreatePermissionResponse>('/permissions', data);
  }

  async getPermissions(): Promise<Permission[]> {
    return apiClient.get<Permission[]>('/permissions');
  }

  async getPermission(id: number): Promise<Permission> {
    return apiClient.get<Permission>(`/permissions/${id}`);
  }

  async updatePermission(id: number, data: Partial<CreatePermissionRequest>): Promise<Permission> {
    return apiClient.patch<Permission>(`/permissions/${id}`, data);
  }

  async deletePermission(id: number): Promise<void> {
    return apiClient.delete<void>(`/permissions/${id}`);
  }
}

// Export singleton instance
export const permissionService = new PermissionService();

// Export individual methods for convenience
export const { createPermission, getPermissions, getPermission, updatePermission, deletePermission } = permissionService;
