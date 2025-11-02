import React from 'react';
import { usePermissions } from '@/hooks/usePermissions';

interface PermissionGuardProps {
  children: React.ReactNode;
  permission?: string;
  permissions?: string[];
  requireAll?: boolean;
  fallback?: React.ReactNode;
}

/**
 * Component that conditionally renders children based on user permissions
 * 
 * @example
 * // Single permission
 * <PermissionGuard permission="create_user">
 *   <CreateUserButton />
 * </PermissionGuard>
 * 
 * @example
 * // Any of multiple permissions
 * <PermissionGuard permissions={["view_users", "view_all_users"]}>
 *   <UsersList />
 * </PermissionGuard>
 * 
 * @example
 * // All permissions required
 * <PermissionGuard permissions={["create_user", "assign_role"]} requireAll>
 *   <CreateUserWithRoleButton />
 * </PermissionGuard>
 * 
 * @example
 * // With fallback
 * <PermissionGuard permission="admin_panel" fallback={<AccessDenied />}>
 *   <AdminPanel />
 * </PermissionGuard>
 */
export function PermissionGuard({
  children,
  permission,
  permissions,
  requireAll = false,
  fallback = null,
}: PermissionGuardProps) {
  const { hasPermission, hasAnyPermission, hasAllPermissions } = usePermissions();

  let hasAccess = false;

  if (permission) {
    hasAccess = hasPermission(permission);
  } else if (permissions && permissions.length > 0) {
    hasAccess = requireAll 
      ? hasAllPermissions(permissions)
      : hasAnyPermission(permissions);
  } else {
    // If no permissions specified, render children by default
    hasAccess = true;
  }

  return hasAccess ? <>{children}</> : <>{fallback}</>;
}

