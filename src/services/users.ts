import { apiClient } from './api';
import { ServiceUser } from '@/interfaces';

class UserService {
  async getUsers(): Promise<ServiceUser[]> {
    return apiClient.get<ServiceUser[]>('/api/user-management/users');
  }

  async getUser(id: string): Promise<ServiceUser> {
    return apiClient.get<ServiceUser>(`/api/user-management/users/${id}`);
  }

  async createUser(data: Partial<ServiceUser>): Promise<ServiceUser> {
    return apiClient.post<ServiceUser>('/api/user-management/users', data);
  }

  async updateUser(id: string, data: Partial<ServiceUser>): Promise<ServiceUser> {
    return apiClient.put<ServiceUser>(`/api/user-management/users/${id}`, data);
  }

  async deleteUser(id: string): Promise<void> {
    return apiClient.delete<void>(`/api/user-management/users/${id}`);
  }
}

export const userService = new UserService();
export const { getUsers, getUser, createUser, updateUser, deleteUser } = userService;
