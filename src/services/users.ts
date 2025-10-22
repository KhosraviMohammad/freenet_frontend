import { apiClient } from './api';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role?: string;
}

class UserService {
  async getUsers(): Promise<User[]> {
    return apiClient.get<User[]>('/api/user-management/users');
  }

  async getUser(id: string): Promise<User> {
    return apiClient.get<User>(`/api/user-management/users/${id}`);
  }

  async createUser(data: Partial<User>): Promise<User> {
    return apiClient.post<User>('/api/user-management/users', data);
  }

  async updateUser(id: string, data: Partial<User>): Promise<User> {
    return apiClient.put<User>(`/api/user-management/users/${id}`, data);
  }

  async deleteUser(id: string): Promise<void> {
    return apiClient.delete<void>(`/api/user-management/users/${id}`);
  }
}

export const userService = new UserService();
export const { getUsers, getUser, createUser, updateUser, deleteUser } = userService;
