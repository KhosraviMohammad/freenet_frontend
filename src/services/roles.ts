import { apiClient } from './api';
import { Role, CreateRoleRequest, UpdateRoleRequest, AssignPermissionsRequest } from '@/interfaces';
const prefix = '/api/role-management';

class RoleService {
  // Basic CRUD operations
  async createRole(data: CreateRoleRequest): Promise<Role> {
    return apiClient.post<Role>(`${prefix}/roles`, data);
  }

  async getRoles(): Promise<Role[]> {
    return apiClient.get<Role[]>(`${prefix}/roles`);
  }

  async getRole(id: number): Promise<Role> {
    return apiClient.get<Role>(`${prefix}/roles/${id}`);
  }

  async updateRole(id: number, data: UpdateRoleRequest): Promise<Role> {
    return apiClient.patch<Role>(`${prefix}/roles/${id}`, data);
  }

  async deleteRole(id: number): Promise<Role> {
    return apiClient.delete<Role>(`${prefix}/roles/${id}`);
  }

  // Permission management
  async assignPermissions(id: number, data: AssignPermissionsRequest): Promise<Role> {
    return apiClient.post<Role>(`${prefix}/roles/${id}/permissions`, data);
  }
}

// Export singleton instance
export const roleService = new RoleService();

// Export individual methods for convenience
export const { createRole, getRoles, getRole, updateRole, deleteRole, assignPermissions } = roleService;
