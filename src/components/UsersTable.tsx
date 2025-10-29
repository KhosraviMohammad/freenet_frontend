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
import StatusChangeModal from './StatusChangeModal';
import UserEditModal from './UserEditModal';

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
      const data = await userService.getAdminUsers(filters);
      setUsers(data);
    } catch (error) {
      console.error('Error loading users:', error);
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
        setRoles(rolesData);
      } catch (error) {
        console.error('Error loading roles:', error);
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
    <div className="bg-white rounded-xl shadow-md">
      {/* Filters */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">جستجو</label>
            <div className="flex gap-2">
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="جستجو بر اساس نام، ایمیل یا موبایل..."
                className="flex-1"
              />
              <Button onClick={handleSearch} variant="outline">جستجو</Button>
            </div>
          </div>
          
          <div className="min-w-[150px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">وضعیت</label>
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

          <div className="min-w-[150px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">نقش</label>
            <Select onValueChange={handleRoleFilter}>
              <SelectTrigger>
                <SelectValue placeholder="انتخاب نقش" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">همه</SelectItem>
                {roles.map((role) => (
                  <SelectItem key={role.id} value={role.name}>{role.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button onClick={clearFilters} variant="outline">پاک کردن فیلترها</Button>
        </div>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-700 whitespace-nowrap">
                نام
              </th>
              <th className="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-700 whitespace-nowrap">
                نام خانوادگی
              </th>
              <th className="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-700 whitespace-nowrap">
                ایمیل
              </th>
              <th className="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-700 whitespace-nowrap">
                موبایل
              </th>
              <th className="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-700 whitespace-nowrap">
                وضعیت
              </th>
              <th className="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-700 whitespace-nowrap">
                نقش
              </th>
              <th className="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-700 whitespace-nowrap">
                عملیات
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {users.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 sm:px-6 py-8 sm:py-12 text-center text-gray-500">
                  هیچ کاربری یافت نشد
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-800 whitespace-nowrap">
                    {user.name}
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-800 whitespace-nowrap">
                    {user.family}
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-600">
                    <span className="block max-w-[200px] truncate">{user.email}</span>
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-800 whitespace-nowrap">
                    {user.mobile}
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                      user.status === 'INACTIVE' ? 'bg-gray-100 text-gray-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {user.status === 'ACTIVE' ? 'فعال' : 
                       user.status === 'INACTIVE' ? 'غیرفعال' : 'معلق'}
                    </span>
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-800 whitespace-nowrap">
                    {user.role.name}
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm whitespace-nowrap">
                    <div className="flex gap-2 flex-wrap">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleEdit(user)}
                      >
                        ویرایش
                      </Button>
                      <Button 
                        size="sm" 
                        variant="secondary"
                        onClick={() => handleStatusChange(user)}
                      >
                        تغییر وضعیت
                      </Button>
                      <Button 
                        size="sm" 
                        variant="default"
                        onClick={() => handleImpersonate(user)}
                        disabled={impersonating === user.id}
                      >
                        {impersonating === user.id ? "در حال ورود..." : "ورود به عنوان کاربر"}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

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
