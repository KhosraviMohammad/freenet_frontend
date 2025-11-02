import { useEffect, useState } from 'react';
import { authService } from '@/services/auth';

export function usePermissions() {
  const [permissions, setPermissions] = useState<string[]>([]);
  const [role, setRole] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  const updatePermissions = () => {
    setPermissions(authService.getPermissions());
    setRole(authService.getUserRole());
    setUserId(authService.getUserId());
  };

  useEffect(() => {
    // Get permissions on mount
    updatePermissions();

    // Listen for storage changes (for impersonation/switch back)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'user_permissions' || e.key === 'user_role' || e.key === 'access_token') {
        updatePermissions();
      }
    };

    // Listen for custom events (for same-tab updates)
    const handlePermissionsUpdate = () => {
      updatePermissions();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('permissionsUpdated', handlePermissionsUpdate);

    // Poll for changes every second (as backup)
    const interval = setInterval(updatePermissions, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('permissionsUpdated', handlePermissionsUpdate);
      clearInterval(interval);
    };
  }, []);

  const hasPermission = (permission: string): boolean => {
    return permissions.includes(permission);
  };

  const hasAnyPermission = (requiredPermissions: string[]): boolean => {
    return requiredPermissions.some(p => permissions.includes(p));
  };

  const hasAllPermissions = (requiredPermissions: string[]): boolean => {
    return requiredPermissions.every(p => permissions.includes(p));
  };

  return {
    permissions,
    role,
    userId,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
  };
}

