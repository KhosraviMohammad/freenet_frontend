/**
 * Full permission object from API
 */
export interface PermissionDetail {
  id: number;
  name: string;
  code: string;
  description: string;
  resource: string;
  action: 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT';
  created_at: string;
  updated_at: string;
}

/**
 * Permission resources
 */
export type PermissionResource = 
  | 'user_management'
  | 'mission'
  | 'mission_service';

/**
 * All available permission names (from JWT token)
 */
export type PermissionName =
  // User Management
  | 'view_all_users'
  | 'update_user_status'
  | 'view_providers'
  | 'update_provider_verification'
  | 'assign_role'
  | 'create_user'
  | 'update_user'
  | 'impersonate_user'
  // Group Management
  | 'create_group'
  | 'view_groups'
  | 'update_group'
  | 'delete_group'
  | 'manage_group_members'
  // Permission Management
  | 'create_permission'
  | 'get_permission_list'
  | 'update_permission'
  | 'delete_permission'
  // Role Management
  | 'create_role'
  | 'get_role_list'
  | 'update_role'
  | 'delete_role'
  | 'assign_role_permission'
  // Mission Management
  | 'create_mission'
  | 'update_mission'
  | 'delete_mission'
  | 'update_mission_status'
  | 'get_conditional_config'
  | 'get_mission_config'
  | 'calc_price'
  | 'get_missions'
  | 'get_mission_by_id'
  // Campaign Management
  | 'create_campaign'
  | 'get_campaigns'
  | 'get_campaign_by_id'
  | 'update_campaign'
  | 'delete_campaign';

/**
 * Permission grouped by category
 */
export interface PermissionCategory {
  name: string;
  description: string;
  permissions: PermissionDetail[];
}

/**
 * Permission check result
 */
export interface PermissionCheckResult {
  hasPermission: boolean;
  permission?: PermissionDetail;
  reason?: string;
}

/**
 * Alias for backward compatibility
 */
export type Permission = PermissionDetail;

/**
 * Request to create a new permission
 */
export interface CreatePermissionRequest {
  name: string;
  code: string;
  description: string;
  resource: string;
  action: 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT';
}

/**
 * Response after creating a permission
 */
export interface CreatePermissionResponse {
  id: number;
  name: string;
  code: string;
  description: string;
  resource: string;
  action: 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT';
  created_at: string;
  updated_at: string;
}
