import { apiClient } from './api';
import { ServiceUser, UserProfile, UpdateUserProfileRequest, UpdateUserProfileResponse, ChangePasswordRequest, ChangePasswordResponse, ChangeMobileRequest, ChangeMobileResponse, DeleteAccountResponse, AdminUser, AdminUserFilters, CreateAdminUserRequest, CreateAdminUserResponse, UpdateUserStatusRequest, UpdateUserStatusResponse, UpdateUserRoleRequest, UpdateUserRoleResponse, ImpersonateUserRequest, ImpersonateUserResponse } from '@/interfaces';

class UserService {
  async getUsers(): Promise<ServiceUser[]> {
    return apiClient.get<ServiceUser[]>('/api/user-management/users');
  }

  async getMyProfile(): Promise<UserProfile> {
    return apiClient.get<UserProfile>('/users/me');
  }

  async updateMyProfile(data: UpdateUserProfileRequest): Promise<UpdateUserProfileResponse> {
    return apiClient.patch<UpdateUserProfileResponse>('/users/me', data);
  }

  async deleteMyAccount(): Promise<DeleteAccountResponse> {
    return apiClient.delete<DeleteAccountResponse>('/users/me');
  }

  async changePassword(data: ChangePasswordRequest): Promise<ChangePasswordResponse> {
    return apiClient.post<ChangePasswordResponse>('/users/me/password', data);
  }

  async changeMobile(data: ChangeMobileRequest): Promise<ChangeMobileResponse> {
    return apiClient.post<ChangeMobileResponse>('/users/me/mobile', data);
  }

  // Admin methods
  async getAdminUsers(filters?: AdminUserFilters): Promise<AdminUser[]> {
    const queryParams = new URLSearchParams();
    if (filters?.search) queryParams.append('search', filters.search);
    if (filters?.mobile) queryParams.append('mobile', filters.mobile);
    if (filters?.email) queryParams.append('email', filters.email);
    if (filters?.status) queryParams.append('status', filters.status);
    if (filters?.role) queryParams.append('role', filters.role);
    
    const queryString = queryParams.toString();
    const endpoint = queryString ? `/admin/users?${queryString}` : '/admin/users';
    return apiClient.get<AdminUser[]>(endpoint);
  }

  async createAdminUser(data: CreateAdminUserRequest): Promise<CreateAdminUserResponse> {
    return apiClient.post<CreateAdminUserResponse>('/admin/users', data);
  }

  async updateUserStatus(id: string, data: UpdateUserStatusRequest): Promise<UpdateUserStatusResponse> {
    return apiClient.patch<UpdateUserStatusResponse>(`/admin/users/${id}/status`, data);
  }

  async updateUserRole(id: string, data: UpdateUserRoleRequest): Promise<UpdateUserRoleResponse> {
    return apiClient.patch<UpdateUserRoleResponse>(`/admin/users/${id}/role`, data);
  }

  async impersonateUser(data: ImpersonateUserRequest): Promise<ImpersonateUserResponse> {
    return apiClient.post<ImpersonateUserResponse>('/admin/users/impersonate', data);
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
export const { getUsers, getMyProfile, updateMyProfile, deleteMyAccount, changePassword, changeMobile, getAdminUsers, createAdminUser, updateUserStatus, updateUserRole, impersonateUser, getUser, createUser, updateUser, deleteUser } = userService;
