'use client';

import { useState, useEffect, useCallback } from 'react';
import { AdminProvider, AdminProviderFilters, AdminProvidersResponse } from '@/interfaces';
import { providerService } from '@/services/providers';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { ResponsiveTable } from '@/components/ui/responsive-table';
import ProviderVerificationModal from './ProviderVerificationModal';
import { Activity } from 'lucide-react';

interface ProvidersTableProps {
  refreshTrigger?: number;
}

export default function ProvidersTable({ refreshTrigger }: ProvidersTableProps) {
  const [providers, setProviders] = useState<AdminProvider[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<AdminProviderFilters>({ page: 1, limit: 10 });
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 0 });
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileFilter, setMobileFilter] = useState('');
  const [verificationModal, setVerificationModal] = useState<{
    isOpen: boolean;
    provider: AdminProvider | null;
    isLoading: boolean;
  }>({
    isOpen: false,
    provider: null,
    isLoading: false
  });

  const loadProviders = useCallback(async () => {
    try {
      setLoading(true);
      const response = await providerService.getAdminProviders(filters);
      console.log('Providers API response:', response);
      
      // Handle paginated response
      if (response && typeof response === 'object' && 'data' in response) {
        const paginatedResponse = response as AdminProvidersResponse;
        setProviders(paginatedResponse.data);
        setPagination({
          page: paginatedResponse.page || 1,
          limit: paginatedResponse.limit || 10,
          total: paginatedResponse.total || 0,
          totalPages: paginatedResponse.totalPages || 0
        });
      } else {
        setProviders([]);
        setPagination({ page: 1, limit: 10, total: 0, totalPages: 0 });
      }
    } catch (error) {
      console.error('Error loading providers:', error);
      console.error('Error details:', {
        message: error instanceof Error ? error.message : String(error),
        error
      });
      
      let errorMessage = 'خطا در بارگذاری ارائه‌دهندگان';
      if (error && typeof error === 'object' && 'message' in error) {
        errorMessage = (error as { message: string }).message || errorMessage;
      }
      
      toast.error(errorMessage);
      setProviders([]);
      setPagination({ page: 1, limit: 10, total: 0, totalPages: 0 });
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadProviders();
  }, [filters, loadProviders]);

  useEffect(() => {
    if (refreshTrigger !== undefined && refreshTrigger > 0) {
      loadProviders();
    }
  }, [refreshTrigger, loadProviders]);

  const handleSearch = () => {
    setFilters(prev => ({ ...prev, search: searchTerm, page: 1 }));
  };

  const handleMobileFilter = () => {
    if (mobileFilter) {
      setFilters(prev => ({ ...prev, mobile: mobileFilter, page: 1 }));
    } else {
      setFilters(prev => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { mobile, ...rest } = prev;
        return { ...rest, page: 1 };
      });
    }
  };

  const handleVerificationStatusFilter = (filterStatus: string) => {
    if (filterStatus === 'ALL') {
      setFilters(prev => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { verification_status, ...rest } = prev;
        return { ...rest, page: 1 };
      });
    } else {
      setFilters(prev => ({ ...prev, verification_status: filterStatus as AdminProviderFilters['verification_status'], page: 1 }));
    }
  };

  const clearFilters = () => {
    setFilters({ page: 1, limit: 10 });
    setSearchTerm('');
    setMobileFilter('');
  };

  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVerificationChange = (provider: AdminProvider) => {
    setVerificationModal({
      isOpen: true,
      provider,
      isLoading: false
    });
  };

  const handleVerificationChanged = async () => {
    await loadProviders();
    setVerificationModal({
      isOpen: false,
      provider: null,
      isLoading: false
    });
  };

  const cancelVerificationChange = () => {
    setVerificationModal({
      isOpen: false,
      provider: null,
      isLoading: false
    });
  };

  const getVerificationStatusLabel = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'در انتظار';
      case 'APPROVED':
        return 'تایید شده';
      case 'REJECTED':
        return 'رد شده';
      default:
        return status;
    }
  };

  const getVerificationStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return 'bg-green-100 text-green-800';
      case 'REJECTED':
        return 'bg-red-100 text-red-800';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-red-50 text-black';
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
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch();
                  }
                }}
              />
              <Button onClick={handleSearch} variant="outline" size="sm" className="whitespace-nowrap">جستجو</Button>
            </div>
          </div>

          <div className="flex-1 min-w-full sm:min-w-[200px]">
            <label className="block text-xs sm:text-sm font-medium text-black mb-1">موبایل</label>
            <div className="flex gap-2">
              <Input
                value={mobileFilter}
                onChange={(e) => setMobileFilter(e.target.value)}
                placeholder="شماره موبایل..."
                className="flex-1 text-sm"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleMobileFilter();
                  }
                }}
              />
              <Button onClick={handleMobileFilter} variant="outline" size="sm" className="whitespace-nowrap">فیلتر</Button>
            </div>
          </div>
          
          <div className="w-full sm:w-auto sm:min-w-[150px]">
            <label className="block text-xs sm:text-sm font-medium text-black mb-1">وضعیت تایید</label>
            <Select onValueChange={handleVerificationStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="انتخاب وضعیت" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">همه</SelectItem>
                <SelectItem value="PENDING">در انتظار</SelectItem>
                <SelectItem value="APPROVED">تایید شده</SelectItem>
                <SelectItem value="REJECTED">رد شده</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="w-full sm:w-auto sm:min-w-[150px]">
            <label className="block text-xs sm:text-sm font-medium text-black mb-1">پاک کردن فیلترها</label>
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
          <thead className="bg-red-50 sticky top-0 z-10">
            <tr>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-black whitespace-nowrap">
                نام شرکت
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-black whitespace-nowrap">
                نماینده
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-black whitespace-nowrap">
                نام کاربر
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-black whitespace-nowrap">
                موبایل
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-black whitespace-nowrap">
                وضعیت تایید
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-black whitespace-nowrap">
                تاریخ ایجاد
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-black whitespace-nowrap">
                عملیات
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-red-200">
            {providers.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-3 sm:px-4 py-8 sm:py-12 text-center text-red-500 text-sm">
                  هیچ ارائه‌دهنده‌ای یافت نشد
                </td>
              </tr>
            ) : (
              providers.map((provider) => (
                <tr key={provider.id} className="hover:bg-red-50 transition-colors">
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-black">
                    <span className="block max-w-[150px] sm:max-w-[200px] truncate" title={provider.company_name}>
                      {provider.company_name || '-'}
                    </span>
                  </td>
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-black">
                    <span className="block max-w-[120px] sm:max-w-[150px] truncate" title={provider.representative_name}>
                      {provider.representative_name || '-'}
                    </span>
                  </td>
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-black">
                    <span className="block max-w-[120px] sm:max-w-[150px] truncate" title={provider.user ? `${provider.user.name || ''} ${provider.user.family || ''}` : '-'}>
                      {provider.user ? `${provider.user.name || ''} ${provider.user.family || ''}`.trim() || '-' : '-'}
                    </span>
                  </td>
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-800 whitespace-nowrap">
                    {provider.user?.mobile || '-'}
                  </td>
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getVerificationStatusColor(provider.verification_status)}`}>
                      {getVerificationStatusLabel(provider.verification_status)}
                    </span>
                  </td>
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-black whitespace-nowrap">
                    {new Date(provider.created_at).toLocaleDateString('fa-IR')}
                  </td>
                  <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs whitespace-nowrap">
                    <div className="flex gap-1 sm:gap-2 flex-wrap">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleVerificationChange(provider)}
                        className="text-xs px-2 py-1 h-auto bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white border-0"
                        title="تغییر وضعیت تایید"
                      >
                        <Activity className="w-3 h-3 sm:w-4 sm:h-4" />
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
      {pagination.totalPages > 1 && (
        <div className="p-3 sm:p-4 border-t border-red-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-black">
            نمایش {((pagination.page - 1) * pagination.limit) + 1} تا {Math.min(pagination.page * pagination.limit, pagination.total)} از {pagination.total}
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => handlePageChange(pagination.page - 1)}
              disabled={pagination.page <= 1 || loading}
            >
              قبلی
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                let pageNum;
                if (pagination.totalPages <= 5) {
                  pageNum = i + 1;
                } else if (pagination.page <= 3) {
                  pageNum = i + 1;
                } else if (pagination.page >= pagination.totalPages - 2) {
                  pageNum = pagination.totalPages - 4 + i;
                } else {
                  pageNum = pagination.page - 2 + i;
                }
                return (
                  <Button
                    key={pageNum}
                    size="sm"
                    variant={pagination.page === pageNum ? 'default' : 'outline'}
                    onClick={() => handlePageChange(pageNum)}
                    disabled={loading}
                    className={pagination.page === pageNum ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white border-0' : 'min-w-[32px]'}
                  >
                    {pageNum}
                  </Button>
                );
              })}
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handlePageChange(pagination.page + 1)}
              disabled={pagination.page >= pagination.totalPages || loading}
            >
              بعدی
            </Button>
          </div>
        </div>
      )}

      <ProviderVerificationModal
        isOpen={verificationModal.isOpen}
        onClose={cancelVerificationChange}
        onVerificationChanged={handleVerificationChanged}
        provider={verificationModal.provider}
        isLoading={verificationModal.isLoading}
      />
    </div>
  );
}

