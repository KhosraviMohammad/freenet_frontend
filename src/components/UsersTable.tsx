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
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [totalUsers, setTotalUsers] = useState(0);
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
      setTotalUsers(usersData.length);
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
        const rolesArray = Array.isArray(rolesData) ? rolesData : [];
        setRoles(rolesArray);
        if (rolesArray.length === 0) {
          console.warn('No roles found from API');
        }
      } catch (error) {
        console.error('Error loading roles:', error);
        toast.error('خطا در بارگذاری نقش‌ها');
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
    setCurrentPage(1);
  };

  // Pagination calculations
  const totalPages = Math.ceil(totalUsers / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedUsers = users.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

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
      
      // Navigate to user dashboard
      setTimeout(() => {
        router.push('/admin/dashboard');
        router.refresh();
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
        <div className="text-center text-red-500">در حال بارگذاری...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Filters */}
      <div className="p-3 sm:p-4 border-b border-red-200">
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
          <div className="flex-1 min-w-full sm:min-w-[200px]">
            <label className="block text-xs sm:text-sm font-medium text-black mb-1">جستجو</label>
            <div className="flex gap-2">
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="جستجو..."
                className="flex-1 text-sm"
              />
              <Button 
                onClick={handleSearch} 
                variant="outline" 
                size="sm" 
                className="whitespace-nowrap bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white border-0"
              >
                جستجو
              </Button>
            </div>
          </div>
          
          <div className="w-full sm:w-auto sm:min-w-[150px]">
            <label className="block text-xs sm:text-sm font-medium text-black mb-1">وضعیت</label>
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
            <label className="block text-xs sm:text-sm font-medium text-black mb-1">نقش</label>
            <Select onValueChange={handleRoleFilter}>
              <SelectTrigger>
                <SelectValue placeholder="انتخاب نقش" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">همه</SelectItem>
                {Array.isArray(roles) && roles.length > 0 ? (
                  roles.map((role) => (
                    <SelectItem key={role.id} value={role.name}>{role.name}</SelectItem>
                  ))
                ) : (
                  <SelectItem value="NO_ROLES" disabled>نقشی یافت نشد</SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>

          <div className="w-full sm:w-auto sm:min-w-[150px]">
            <label className="block text-xs sm:text-sm font-medium text-black mb-1">پاک کردن فیلترها</label>
            <Button
              onClick={clearFilters}
              variant="outline"
              size="sm"
              className="w-full sm:w-auto bg-gray-200 hover:bg-gray-300 text-gray-700 border-0"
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
          <thead className="bg-red-50 sticky top-0 z-10">
            <tr>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-black whitespace-nowrap">
                نام
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-black whitespace-nowrap">
                نام خانوادگی
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-black whitespace-nowrap">
                ایمیل
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-black whitespace-nowrap">
                موبایل
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-black whitespace-nowrap">
                وضعیت
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-black whitespace-nowrap">
                نقش
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-black whitespace-nowrap">
                عملیات
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-red-200">
            {paginatedUsers.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-3 sm:px-4 py-8 sm:py-12 text-center text-red-500 text-sm">
                  {users.length === 0 ? 'هیچ کاربری یافت نشد' : 'در این صفحه کاربری وجود ندارد'}
                </td>
              </tr>
            ) : (
              paginatedUsers.map((user) => (
                <tr key={user.id} className="hover:bg-red-50 transition-colors">
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-black">
                    <span className="block max-w-[120px] sm:max-w-[150px] truncate" title={user.name || ''}>{user.name || '-'}</span>
                  </td>
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-black">
                    <span className="block max-w-[120px] sm:max-w-[150px] truncate" title={user.family || ''}>{user.family || '-'}</span>
                  </td>
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-black">
                    <span className="block max-w-[150px] sm:max-w-[200px] truncate" title={user.email || ''}>{user.email || '-'}</span>
                  </td>
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-800 whitespace-nowrap">
                    {user.mobile || '-'}
                  </td>
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                      user.status === 'INACTIVE' ? 'bg-red-50 text-black' :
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
                        className="text-xs px-2 py-1 h-auto bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white border-0"
                        title="ویرایش"
                      >
                        <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleStatusChange(user)}
                        className="text-xs px-2 py-1 h-auto hidden sm:inline-flex bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white border-0"
                        title="تغییر وضعیت"
                      >
                        <Activity className="w-3 h-3 sm:w-4 sm:h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="default"
                        onClick={() => handleImpersonate(user)}
                        disabled={impersonating === user.id}
                        className="text-xs px-2 py-1 h-auto hidden lg:inline-flex bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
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

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="p-3 sm:p-4 border-t border-red-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-black">
            نمایش {startIndex + 1} تا {Math.min(endIndex, totalUsers)} از {totalUsers}
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage <= 1 || loading}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 border-0"
            >
              قبلی
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                return (
                  <Button
                    key={pageNum}
                    size="sm"
                    variant={currentPage === pageNum ? 'default' : 'outline'}
                    onClick={() => handlePageChange(pageNum)}
                    disabled={loading}
                    className={`min-w-[32px] ${
                      currentPage === pageNum
                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white'
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-700 border-0'
                    }`}
                  >
                    {pageNum}
                  </Button>
                );
              })}
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage >= totalPages || loading}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 border-0"
            >
              بعدی
            </Button>
          </div>
        </div>
      )}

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
