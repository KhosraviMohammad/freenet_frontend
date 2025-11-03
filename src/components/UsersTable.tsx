'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { AdminUser, AdminUserFilters, Role } from '@/interfaces';
import { userService } from '@/services/users';
import { roleService } from '@/services/roles';
import { authService } from '@/services/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { ResponsiveTable } from '@/components/ui/responsive-table';
import StatusChangeModal from './StatusChangeModal';
import UserEditModal from './UserEditModal';
import { Edit, Activity, LogIn, Loader2 } from 'lucide-react';

interface UsersTableProps {
  refreshTrigger?: number;
}

export default function UsersTable({ refreshTrigger }: UsersTableProps) {
  const router = useRouter();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<AdminUserFilters>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [roles, setRoles] = useState<Role[]>([]);
  const [impersonating, setImpersonating] = useState<string | null>(null);
  const [statusModal, setStatusModal] = useState<{
    isOpen: boolean;
    user: AdminUser | null;
    isLoading: boolean;
  }>({
    isOpen: false,
    user: null,
    isLoading: false
  });
  const [editModal, setEditModal] = useState<{
    isOpen: boolean;
    user: AdminUser | null;
  }>({
    isOpen: false,
    user: null
  });

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await userService.getAdminUsers(filters);
      console.log('Users API response:', response);
      console.log('Response type:', typeof response);
      console.log('Is array:', Array.isArray(response));
      
      // Handle different response structures
      let usersData: AdminUser[] = [];
      
      if (Array.isArray(response)) {
        usersData = response;
      } else if (response && typeof response === 'object') {
        // Check if data is wrapped in a property
        const responseObj = response as Record<string, unknown>;
        if ('data' in responseObj && Array.isArray(responseObj.data)) {
          usersData = responseObj.data as AdminUser[];
        } else if ('results' in responseObj && Array.isArray(responseObj.results)) {
          usersData = responseObj.results as AdminUser[];
        } else if ('users' in responseObj && Array.isArray(responseObj.users)) {
          usersData = responseObj.users as AdminUser[];
        }
      }
      
      console.log('Final users data:', usersData);
      setUsers(usersData);
    } catch (error) {
      console.error('Error loading users:', error);
      console.error('Error details:', {
        message: error instanceof Error ? error.message : String(error),
        error
      });
      
      let errorMessage = 'خطا در بارگذاری کاربران';
      if (error && typeof error === 'object' && 'message' in error) {
        errorMessage = (error as { message: string }).message || errorMessage;
      }
      
      toast.error(errorMessage);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadUsers();
  }, [filters, loadUsers]);

  // Refresh when refreshTrigger changes
  useEffect(() => {
    if (refreshTrigger !== undefined && refreshTrigger > 0) {
      loadUsers();
    }
  }, [refreshTrigger, loadUsers]);

  // Load roles for role filter (same source as Roles page)
  useEffect(() => {
    const loadRoles = async () => {
      try {
        const rolesData = await roleService.getRoles();
        // Ensure roles is always an array
        setRoles(Array.isArray(rolesData) ? rolesData : []);
      } catch (error) {
        console.error('Error loading roles:', error);
        setRoles([]);
      }
    };

    loadRoles();
  }, []);

  const handleSearch = () => {
    setFilters(prev => ({ ...prev, search: searchTerm }));
  };

  const handleStatusFilter = (filterStatus: string) => {
    if (filterStatus === 'ALL') {
      setFilters(prev => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { status, ...rest } = prev;
        return rest;
      });
    } else {
      setFilters(prev => ({ ...prev, status: filterStatus as AdminUserFilters['status'] }));
    }
  };

  const handleRoleFilter = (selectedRole: string) => {
    if (selectedRole === 'ALL') {
      setFilters(prev => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { role, ...rest } = prev;
        return rest;
      });
    } else {
      setFilters(prev => ({ ...prev, role: selectedRole }));
    }
  };

  const clearFilters = () => {
    setFilters({});
    setSearchTerm('');
  };

  const handleStatusChange = (user: AdminUser) => {
    setStatusModal({
      isOpen: true,
      user,
      isLoading: false
    });
  };

  const handleStatusChanged = async () => {
    await loadUsers(); // Reload the users list
    setStatusModal({
      isOpen: false,
      user: null,
      isLoading: false
    });
  };

  const cancelStatusChange = () => {
    setStatusModal({
      isOpen: false,
      user: null,
      isLoading: false
    });
  };

  const handleEdit = (user: AdminUser) => {
    setEditModal({
      isOpen: true,
      user
    });
  };

  const handleEditCancel = () => {
    setEditModal({
      isOpen: false,
      user: null
    });
  };

  const handleEditUpdated = async () => {
    await loadUsers(); // Reload the users list
    setEditModal({
      isOpen: false,
      user: null
    });
  };

  const handleImpersonate = async (user: AdminUser) => {
    setImpersonating(user.id);
    try {
      // Store current admin tokens before impersonating
      authService.storeAdminTokensForImpersonation();
      
      const response = await userService.impersonateUser({ mobile: user.mobile });
      
      // Store the impersonated user's tokens
      authService.storeTokens({
        access_token: response.access_token,
        refresh_token: response.refresh_token
      }, true);
      
      toast.success(`ورود به عنوان ${user.name} ${user.family} موفقیت آمیز بود`);
      
      // Navigate to home page
      setTimeout(() => {
        router.push('/');
      }, 1000);
    } catch (error) {
      console.error('Impersonation error:', error);
      let errorMessage = "خطا در ورود به عنوان کاربر";
      
      if (error && typeof error === 'object' && 'message' in error) {
        errorMessage = (error as { message: string }).message;
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }
      
      toast.error(errorMessage);
    } finally {
      setImpersonating(null);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8">
        <div className="text-center text-gray-500">در حال بارگذاری...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Filters */}
      <div className="p-3 sm:p-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
          <div className="flex-1 min-w-full sm:min-w-[200px]">
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">جستجو</label>
            <div className="flex gap-2">
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="جستجو..."
                className="flex-1 text-sm"
              />
              <Button onClick={handleSearch} variant="outline" size="sm" className="whitespace-nowrap">جستجو</Button>
            </div>
          </div>
          
          <div className="w-full sm:w-auto sm:min-w-[150px]">
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">وضعیت</label>
            <Select onValueChange={handleStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="انتخاب وضعیت" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">همه</SelectItem>
                <SelectItem value="ACTIVE">فعال</SelectItem>
                <SelectItem value="INACTIVE">غیرفعال</SelectItem>
                <SelectItem value="SUSPENDED">معلق</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="w-full sm:w-auto sm:min-w-[150px]">
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">نقش</label>
            <Select onValueChange={handleRoleFilter}>
              <SelectTrigger>
                <SelectValue placeholder="انتخاب نقش" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">همه</SelectItem>
                {Array.isArray(roles) && roles.map((role) => (
                  <SelectItem key={role.id} value={role.name}>{role.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="w-full sm:w-auto sm:min-w-[150px]">
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">پاک کردن فیلترها</label>
            <Button
              onClick={clearFilters}
              variant="outline"
              size="sm"
              className="w-full sm:w-auto"
              title="پاک کردن همه فیلترهای اعمال شده"
            >
              پاک کردن فیلترها
            </Button>
          </div>
        </div>
      </div>

      {/* Table */}
      <ResponsiveTable>
        <table className="w-full min-w-[800px]">
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                نام
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                نام خانوادگی
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                ایمیل
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                موبایل
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                وضعیت
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                نقش
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                عملیات
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {users.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-3 sm:px-4 py-8 sm:py-12 text-center text-gray-500 text-sm">
                  هیچ کاربری یافت نشد
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-800">
                    <span className="block max-w-[120px] sm:max-w-[150px] truncate" title={user.name || ''}>{user.name || '-'}</span>
                  </td>
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-800">
                    <span className="block max-w-[120px] sm:max-w-[150px] truncate" title={user.family || ''}>{user.family || '-'}</span>
                  </td>
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-600">
                    <span className="block max-w-[150px] sm:max-w-[200px] truncate" title={user.email || ''}>{user.email || '-'}</span>
                  </td>
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-800 whitespace-nowrap">
                    {user.mobile || '-'}
                  </td>
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                      user.status === 'INACTIVE' ? 'bg-gray-100 text-gray-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {user.status === 'ACTIVE' ? 'فعال' : 
                       user.status === 'INACTIVE' ? 'غیرفعال' : 'معلق'}
                    </span>
                  </td>
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-800 whitespace-nowrap">
                    <span className="block max-w-[100px] truncate" title={user.role?.name || '-'}>{user.role?.name || '-'}</span>
                  </td>
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs whitespace-nowrap">
                    <div className="flex gap-1 sm:gap-2 flex-wrap">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleEdit(user)}
                        className="text-xs px-2 py-1 h-auto"
                        title="ویرایش"
                      >
                        <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="secondary"
                        onClick={() => handleStatusChange(user)}
                        className="text-xs px-2 py-1 h-auto hidden sm:inline-flex"
                        title="تغییر وضعیت"
                      >
                        <Activity className="w-3 h-3 sm:w-4 sm:h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="default"
                        onClick={() => handleImpersonate(user)}
                        disabled={impersonating === user.id}
                        className="text-xs px-2 py-1 h-auto hidden lg:inline-flex"
                        title="ورود به عنوان کاربر"
                      >
                        {impersonating === user.id ? (
                          <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 animate-spin" />
                        ) : (
                          <LogIn className="w-3 h-3 sm:w-4 sm:h-4" />
                        )}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </ResponsiveTable>

      <StatusChangeModal
        isOpen={statusModal.isOpen}
        onClose={cancelStatusChange}
        onStatusChanged={handleStatusChanged}
        user={statusModal.user}
        isLoading={statusModal.isLoading}
      />

      <UserEditModal
        isOpen={editModal.isOpen}
        onClose={handleEditCancel}
        onUserUpdated={handleEditUpdated}
        user={editModal.user}
      />
    </div>
  );
}
