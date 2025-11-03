export interface RolePermission {
  id: number;
  name: string;
  description: string;
}

export interface RolePermissionAssignment {
  permission: RolePermission;
  assigned_by?: string;
}

export interface Role {
  id: number;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
  permissions?: RolePermissionAssignment[];
}

export interface CreateRoleRequest {
  name: string;
  description: string;
  permissionIds?: number[];
}

export interface UpdateRoleRequest {
  name?: string;
  description?: string;
  permissionIds?: number[];
}

export interface RoleResponse {
  id: number;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
}
