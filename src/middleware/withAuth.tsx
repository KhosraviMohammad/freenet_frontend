import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { authService } from '@/services/auth';

interface WithAuthOptions {
  requiredPermission?: string;
  requiredPermissions?: string[];
  requireAll?: boolean;
  redirectTo?: string;
}

/**
 * HOC to protect pages with authentication and permission checks
 * 
 * @example
 * // Require authentication only
 * export default withAuth(MyPage);
 * 
 * @example
 * // Require specific permission
 * export default withAuth(UsersPage, { requiredPermission: 'view_all_users' });
 * 
 * @example
 * // Require any of multiple permissions
 * export default withAuth(DashboardPage, { 
 *   requiredPermissions: ['view_users', 'view_all_users'] 
 * });
 * 
 * @example
 * // Require all permissions
 * export default withAuth(AdminPage, { 
 *   requiredPermissions: ['create_user', 'delete_user'],
 *   requireAll: true 
 * });
 */
export function withAuth<P extends object>(
  Component: React.ComponentType<P>,
  options: WithAuthOptions = {}
) {
  return function ProtectedComponent(props: P) {
    const router = useRouter();
    const {
      requiredPermission,
      requiredPermissions,
      requireAll = false,
      redirectTo = '/login'
    } = options;

    useEffect(() => {
      // Check authentication
      if (!authService.isAuthenticated()) {
        router.replace(redirectTo);
        return;
      }

      // Check permissions if required
      if (requiredPermission) {
        if (!authService.hasPermission(requiredPermission)) {
          router.replace('/403'); // Forbidden
          return;
        }
      }

      if (requiredPermissions && requiredPermissions.length > 0) {
        const hasAccess = requireAll
          ? authService.hasAllPermissions(requiredPermissions)
          : authService.hasAnyPermission(requiredPermissions);

        if (!hasAccess) {
          router.replace('/403'); // Forbidden
          return;
        }
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [router]);

    // Show loading or nothing while checking
    if (!authService.isAuthenticated()) {
      return null;
    }

    // Check permissions
    if (requiredPermission && !authService.hasPermission(requiredPermission)) {
      return null;
    }

    if (requiredPermissions && requiredPermissions.length > 0) {
      const hasAccess = requireAll
        ? authService.hasAllPermissions(requiredPermissions)
        : authService.hasAnyPermission(requiredPermissions);

      if (!hasAccess) {
        return null;
      }
    }

    return <Component {...props} />;
  };
}

// Example usage in pages:
// export default withAuth(UsersPage, { requiredPermission: 'view_all_users' });

