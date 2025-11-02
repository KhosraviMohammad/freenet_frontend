import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { authService } from '@/services/auth';
import { usePermissions } from '@/hooks/usePermissions';

interface RouteGuardProps {
  children: React.ReactNode;
  permission?: string;
  permissions?: string[];
  requireAll?: boolean;
  requireAuth?: boolean;
  redirectTo?: string;
  fallback?: React.ReactNode;
}

/**
 * Route Guard Component
 * Protects entire pages/routes based on authentication and permissions
 * 
 * @example
 * // Require authentication only
 * <RouteGuard requireAuth>
 *   <DashboardPage />
 * </RouteGuard>
 * 
 * @example
 * // Require specific permission
 * <RouteGuard permission="view_all_users">
 *   <UsersPage />
 * </RouteGuard>
 * 
 * @example
 * // Require any of multiple permissions
 * <RouteGuard permissions={["view_users", "view_all_users"]}>
 *   <UsersPage />
 * </RouteGuard>
 * 
 * @example
 * // Custom redirect
 * <RouteGuard permission="admin_panel" redirectTo="/dashboard">
 *   <AdminPage />
 * </RouteGuard>
 */
export function RouteGuard({
  children,
  permission,
  permissions,
  requireAll = false,
  requireAuth = true,
  redirectTo = '/login',
  fallback = null,
}: RouteGuardProps) {
  const router = useRouter();
  const { hasPermission, hasAnyPermission, hasAllPermissions } = usePermissions();
  const [isChecking, setIsChecking] = React.useState(true);
  const [hasAccess, setHasAccess] = React.useState(false);

  useEffect(() => {
    const checkAccess = () => {
      // Check authentication first
      if (requireAuth && !authService.isAuthenticated()) {
        router.push(redirectTo);
        return;
      }

      // If no specific permissions required, just check auth
      if (!permission && (!permissions || permissions.length === 0)) {
        setHasAccess(true);
        setIsChecking(false);
        return;
      }

      // Check permissions
      let permissionGranted = false;

      if (permission) {
        permissionGranted = hasPermission(permission);
      } else if (permissions && permissions.length > 0) {
        permissionGranted = requireAll 
          ? hasAllPermissions(permissions)
          : hasAnyPermission(permissions);
      }

      if (!permissionGranted) {
        // Redirect to unauthorized page or back
        router.push('/unauthorized');
        return;
      }

      setHasAccess(true);
      setIsChecking(false);
    };

    checkAccess();
  }, [
    permission, 
    permissions, 
    requireAll, 
    requireAuth, 
    redirectTo, 
    router, 
    hasPermission, 
    hasAnyPermission, 
    hasAllPermissions
  ]);

  // Show loading state while checking
  if (isChecking) {
    return <>{fallback || <div>Loading...</div>}</>;
  }

  // Render children if access granted
  return hasAccess ? <>{children}</> : null;
}

