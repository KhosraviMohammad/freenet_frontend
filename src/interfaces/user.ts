export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface UserWithRole {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'admin' | 'user' | 'moderator';
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  mobile: string;
  first_name: string;
  last_name: string;
  status: string;
  role: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface UpdateUserProfileRequest {
  first_name?: string;
  last_name?: string;
  email?: string;
}

export interface UpdateUserProfileResponse {
  id: string;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  updated_at: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface ChangePasswordResponse {
  message: string;
}

export interface ChangeMobileRequest {
  newMobile: string;
}

export interface ChangeMobileResponse {
  message: string;
}

export interface DeleteAccountResponse {
  message: string;
}

export interface AdminUser {
  id: string;
  name: string;
  family: string;
  mobile: string;
  email: string;
  status: string;
  status_message: string;
  role: {
    name: string;
  };
}

export interface AdminUserFilters {
  search?: string;
  mobile?: string;
  email?: string;
  status?: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  role?: string;
}

export interface CreateAdminUserRequest {
  mobile: string;
  password: string;
  role_id: string | number;
  name?: string;
  family?: string;
  email?: string;
}

export interface CreateAdminUserResponse {
  id: string;
  name: string;
  family: string;
  mobile: string;
  email: string;
  role_id: string;
}

export interface UpdateUserStatusRequest {
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  status_message: string;
}

export interface UpdateUserStatusResponse {
  id: string;
  status: string;
  status_message: string;
}

export interface UpdateUserRoleRequest {
  role_id: string | number;
}

export interface UpdateUserRoleResponse {
  id: string;
  name: string;
  role_id: string;
}

export interface ImpersonateUserRequest {
  mobile: string;
}

export interface ImpersonateUserResponse {
  access_token: string;
  refresh_token: string;
}

export interface UpdateAdminUserRequest {
  name?: string;
  family?: string;
  mobile?: string;
  email?: string;
  birth_date?: string;
  avatar_url?: string;
}

export interface UpdateAdminUserResponse {
  id: string;
  name: string;
  family: string;
  mobile: string;
  email: string;
}