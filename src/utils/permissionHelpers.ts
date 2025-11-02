import { PermissionDetail, PermissionCategory, PermissionName } from '@/interfaces/permission';

/**
 * Group permissions by resource
 */
export function groupPermissionsByResource(permissions: PermissionDetail[]): PermissionCategory[] {
  const grouped = permissions.reduce((acc, permission) => {
    const resource = permission.resource;
    if (!acc[resource]) {
      acc[resource] = [];
    }
    acc[resource].push(permission);
    return acc;
  }, {} as Record<string, PermissionDetail[]>);

  return Object.entries(grouped).map(([resource, perms]) => ({
    name: resource,
    description: getResourceDescription(resource),
    permissions: perms.sort((a, b) => a.id - b.id),
  }));
}

/**
 * Get resource description
 */
function getResourceDescription(resource: string): string {
  const descriptions: Record<string, string> = {
    user_management: 'مدیریت کاربران',
    mission: 'مدیریت ماموریت‌ها',
    mission_service: 'سرویس ماموریت‌ها',
  };
  return descriptions[resource] || resource;
}

/**
 * Filter permissions by action type
 */
export function filterPermissionsByAction(
  permissions: PermissionDetail[],
  action: 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT'
): PermissionDetail[] {
  return permissions.filter(p => p.action === action);
}

/**
 * Search permissions by name or description
 */
export function searchPermissions(
  permissions: PermissionDetail[],
  query: string
): PermissionDetail[] {
  const lowerQuery = query.toLowerCase();
  return permissions.filter(
    p =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.includes(query) ||
      p.code.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Convert permission names array to PermissionDetail objects
 * (if you have the full permissions list from API)
 */
export function mapPermissionNamesToDetails(
  permissionNames: string[],
  allPermissions: PermissionDetail[]
): PermissionDetail[] {
  return permissionNames
    .map(name => allPermissions.find(p => p.name === name))
    .filter((p): p is PermissionDetail => p !== undefined);
}

/**
 * Check if user has CRUD permissions for a resource
 */
export function hasCRUDPermissions(
  userPermissions: string[],
  resourcePrefix: string
): {
  canCreate: boolean;
  canRead: boolean;
  canUpdate: boolean;
  canDelete: boolean;
} {
  return {
    canCreate: userPermissions.some(p => p.startsWith(`create_${resourcePrefix}`)),
    canRead: userPermissions.some(p => p.startsWith(`get_${resourcePrefix}`) || p.startsWith(`view_${resourcePrefix}`)),
    canUpdate: userPermissions.some(p => p.startsWith(`update_${resourcePrefix}`)),
    canDelete: userPermissions.some(p => p.startsWith(`delete_${resourcePrefix}`)),
  };
}

/**
 * Get permission statistics
 */
export function getPermissionStats(permissions: PermissionDetail[]): {
  total: number;
  byAction: Record<string, number>;
  byResource: Record<string, number>;
} {
  const byAction: Record<string, number> = {};
  const byResource: Record<string, number> = {};

  permissions.forEach(p => {
    byAction[p.action] = (byAction[p.action] || 0) + 1;
    byResource[p.resource] = (byResource[p.resource] || 0) + 1;
  });

  return {
    total: permissions.length,
    byAction,
    byResource,
  };
}

/**
 * Format permission for display
 */
export function formatPermissionDisplay(permission: PermissionDetail): string {
  return `${permission.name} (${permission.code}) - ${permission.description}`;
}

/**
 * Check if permission is read-only (GET action)
 */
export function isReadOnlyPermission(permission: PermissionDetail): boolean {
  return permission.action === 'GET';
}

/**
 * Check if permission is destructive (DELETE action)
 */
export function isDestructivePermission(permission: PermissionDetail): boolean {
  return permission.action === 'DELETE';
}

/**
 * Get permission badge color based on action
 */
export function getPermissionBadgeColor(action: string): string {
  const colors: Record<string, string> = {
    GET: 'blue',
    POST: 'green',
    PATCH: 'yellow',
    DELETE: 'red',
    PUT: 'purple',
  };
  return colors[action] || 'gray';
}

