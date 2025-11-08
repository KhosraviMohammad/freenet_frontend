import { apiClient } from './api';
import { Role, CreateRoleRequest, UpdateRoleRequest } from '@/interfaces';

const prefix = '/api/user-management';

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

  // Get users associated with a role
  async getRoleUsers(id: number, page: number = 1, limit: number = 10): Promise<{
    data: Array<{
      id: number;
      name: string;
      email: string;
      role: string;
    }>;
    meta: {
      totalItems: number;
      totalPages: number;
      currentPage: number;
      itemCount: number;
      itemsPerPage: number;
    };
  }> {
    return apiClient.get(`${prefix}/roles/${id}/users?page=${page}&limit=${limit}`);
  }
}

// Export singleton instance
export const roleService = new RoleService();

// Export individual methods for convenience
export const { createRole, getRoles, getRole, updateRole, deleteRole, getRoleUsers } = roleService;
