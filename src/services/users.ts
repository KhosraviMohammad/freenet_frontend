import { apiClient } from './api';
import { ServiceUser, UserProfile, UpdateUserProfileRequest, UpdateUserProfileResponse, ChangePasswordRequest, ChangePasswordResponse, ChangeMobileRequest, ChangeMobileResponse, DeleteAccountResponse, AdminUser, AdminUserFilters, CreateAdminUserRequest, CreateAdminUserResponse, UpdateUserStatusRequest, UpdateUserStatusResponse, UpdateUserRoleRequest, UpdateUserRoleResponse, ImpersonateUserRequest, ImpersonateUserResponse, UpdateAdminUserRequest, UpdateAdminUserResponse } from '@/interfaces';

const prefix = '/api/user-management';

class UserService {
  async logout(): Promise<{ message: string }> {
    return apiClient.post<{ message: string }>(`${prefix}/auth/logout`);
  }
  async getUsers(): Promise<ServiceUser[]> {
    return apiClient.get<ServiceUser[]>(`${prefix}/users`);
  }

  async getMyProfile(): Promise<UserProfile> {
    return apiClient.get<UserProfile>(`${prefix}/users/me`);
  }

  async updateMyProfile(data: UpdateUserProfileRequest): Promise<UpdateUserProfileResponse> {
    return apiClient.patch<UpdateUserProfileResponse>(`${prefix}/users/me`, data);
  }

  async deleteMyAccount(): Promise<DeleteAccountResponse> {
    return apiClient.delete<DeleteAccountResponse>(`${prefix}/users/me`);
  }

  async changePassword(data: ChangePasswordRequest): Promise<ChangePasswordResponse> {
    return apiClient.post<ChangePasswordResponse>(`${prefix}/users/me/password`, data);
  }

  async changeMobile(data: ChangeMobileRequest): Promise<ChangeMobileResponse> {
    return apiClient.post<ChangeMobileResponse>(`${prefix}/users/me/mobile`, data);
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
    const endpoint = queryString ? `${prefix}/admin/users?${queryString}` : `${prefix}/admin/users`;
    return apiClient.get<AdminUser[]>(endpoint);
  }

  async createAdminUser(data: CreateAdminUserRequest): Promise<CreateAdminUserResponse> {
    return apiClient.post<CreateAdminUserResponse>(`${prefix}/admin/users`, data);
  }

  async updateUserStatus(id: string, data: UpdateUserStatusRequest): Promise<UpdateUserStatusResponse> {
    return apiClient.patch<UpdateUserStatusResponse>(`${prefix}/admin/users/${id}/status`, data); // 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'
  }

  async updateUserRole(id: string, data: UpdateUserRoleRequest): Promise<UpdateUserRoleResponse> {
    return apiClient.patch<UpdateUserRoleResponse>(`${prefix}/admin/users/${id}/role`, data);
  }

  async impersonateUser(data: ImpersonateUserRequest): Promise<ImpersonateUserResponse> {
      return apiClient.post<ImpersonateUserResponse>(`${prefix}/admin/users/impersonate`, data);
  }

  async updateAdminUser(id: string, data: UpdateAdminUserRequest): Promise<UpdateAdminUserResponse> {
    return apiClient.patch<UpdateAdminUserResponse>(`${prefix}/admin/users/${id}/update`, data);
  }

  async getUser(id: string): Promise<ServiceUser> {
    return apiClient.get<ServiceUser>(`${prefix}/admin/users/${id}`);
  }

  async createUser(data: Partial<ServiceUser>): Promise<ServiceUser> {
    return apiClient.post<ServiceUser>(`${prefix}/admin/users`, data);
  }

  async updateUser(id: string, data: Partial<ServiceUser>): Promise<ServiceUser> {
    return apiClient.put<ServiceUser>(`${prefix}/admin/users/${id}`, data);
  }

  async deleteUser(id: string): Promise<void> {
    return apiClient.delete<void>(`${prefix}/admin/users/${id}`);
  }
}

export const userService = new UserService();
export const { logout, getUsers, getMyProfile, updateMyProfile, deleteMyAccount, changePassword, changeMobile, getAdminUsers, createAdminUser, updateUserStatus, updateUserRole, impersonateUser, updateAdminUser, getUser, createUser, updateUser, deleteUser } = userService;
