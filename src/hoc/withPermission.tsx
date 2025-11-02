import React, { ComponentType, useEffect } from 'react';
import { useRouter } from 'next/router';
import { authService } from '@/services/auth';

interface WithPermissionOptions {
  permission?: string;
  permissions?: string[];
  requireAll?: boolean;
  requireAuth?: boolean;
  redirectTo?: string;
  fallback?: React.ReactNode;
}

/**
 * Higher-Order Component for permission-based access control
 * Wraps a component and checks permissions before rendering
 * 
 * @example
 * // Single permission
 * export default withPermission(UsersPage, {
 *   permission: 'view_all_users'
 * });
 * 
 * @example
 * // Multiple permissions (any)
 * export default withPermission(DashboardPage, {
 *   permissions: ['view_users', 'view_all_users']
 * });
 * 
 * @example
 * // Multiple permissions (all required)
 * export default withPermission(AdminPage, {
 *   permissions: ['admin_access', 'view_all_users'],
 *   requireAll: true
 * });
 * 
 * @example
 * // Just require authentication
 * export default withPermission(ProfilePage, {
 *   requireAuth: true
 * });
 */
export function withPermission<P extends object>(
  Component: ComponentType<P>,
  options: WithPermissionOptions = {}
) {
  const {
    permission,
    permissions,
    requireAll = false,
    requireAuth = true,
    redirectTo = '/login',
    fallback = <div>Loading...</div>,
  } = options;

  const WrappedComponent = (props: P) => {
    const router = useRouter();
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
          permissionGranted = authService.hasPermission(permission);
        } else if (permissions && permissions.length > 0) {
          permissionGranted = requireAll 
            ? authService.hasAllPermissions(permissions)
            : authService.hasAnyPermission(permissions);
        }

        if (!permissionGranted) {
          // Redirect to unauthorized page
          router.push('/unauthorized');
          return;
        }

        setHasAccess(true);
        setIsChecking(false);
      };

      checkAccess();
    }, [router]);

    // Show loading state while checking
    if (isChecking) {
      return <>{fallback}</>;
    }

    // Render component if access granted
    return hasAccess ? <Component {...props} /> : null;
  };

  // Set display name for debugging
  const componentName = Component.displayName || Component.name || 'Component';
  WrappedComponent.displayName = `withPermission(${componentName})`;

  return WrappedComponent;
}

