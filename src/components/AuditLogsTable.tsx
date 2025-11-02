'use client';

import { useState, useEffect, useCallback } from 'react';
import { AuditLog, AuditLogFilter, KeyValuePair } from '@/interfaces';
import { reportService } from '@/services/report';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { ResponsiveTable } from '@/components/ui/responsive-table';
import { Eye, Loader2, RefreshCw } from 'lucide-react';

export default function AuditLogsTable() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, limit: 20, total: 0 });
  const [filters, setFilters] = useState<AuditLogFilter>({ page: 1, limit: 20 });
  const [actionTypes, setActionTypes] = useState<KeyValuePair[]>([]);
  const [objectTypes, setObjectTypes] = useState<KeyValuePair[]>([]);
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);

  const loadAuditLogs = useCallback(async () => {
    try {
      setLoading(true);
      const response = await reportService.getAuditLogs(filters);
      setLogs(response.items);
      setPagination(response.pagination);
    } catch (error) {
      console.error('Error loading audit logs:', error);
      toast.error('خطا در بارگذاری لاگ‌ها');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadAuditLogs();
  }, [loadAuditLogs]);

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const [actionTypesData, objectTypesData] = await Promise.all([
          reportService.getActionTypes(),
          reportService.getObjectTypes()
        ]);
        setActionTypes(actionTypesData);
        setObjectTypes(objectTypesData);
      } catch (error) {
        console.error('Error loading options:', error);
      }
    };
    loadOptions();
  }, []);

  const handleFilterChange = (key: keyof AuditLogFilter, value: string | number | undefined) => {
    setFilters(prev => {
      const newFilters = { ...prev, [key]: value };
      if (key !== 'page') {
        newFilters.page = 1; // Reset to first page when filter changes
      }
      return newFilters;
    });
  };

  const clearFilters = () => {
    setFilters({ page: 1, limit: 20 });
  };

  const handlePageChange = (newPage: number) => {
    setFilters(prev => ({ ...prev, page: newPage }));
  };

  const handleViewDetails = (log: AuditLog) => {
    setSelectedLog(log);
    setDetailDialogOpen(true);
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('fa-IR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }).format(date);
    } catch {
      return dateString;
    }
  };

  const getResponseTypeBadge = (type: string) => {
    const styles = {
      SUCCESS: 'bg-green-100 text-green-800',
      HANDLED_ERROR: 'bg-yellow-100 text-yellow-800',
      UNHANDLED_ERROR: 'bg-red-100 text-red-800'
    };
    const labels = {
      SUCCESS: 'موفق',
      HANDLED_ERROR: 'خطای مدیریت شده',
      UNHANDLED_ERROR: 'خطای مدیریت نشده'
    };
    return {
      className: styles[type as keyof typeof styles] || 'bg-gray-100 text-gray-800',
      label: labels[type as keyof typeof labels] || type
    };
  };

  if (loading && logs.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8">
        <div className="text-center text-gray-500">در حال بارگذاری...</div>
      </div>
    );
  }

  const totalPages = Math.ceil(pagination.total / pagination.limit);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Filters */}
      <div className="p-3 sm:p-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
          <div className="w-full sm:w-auto sm:min-w-[180px]">
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">نوع عملیات</label>
            <Select onValueChange={(value) => handleFilterChange('actionType', value === 'ALL' ? undefined : value)}>
              <SelectTrigger>
                <SelectValue placeholder="همه" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">همه</SelectItem>
                {actionTypes.map((type) => (
                  <SelectItem key={type.key} value={type.key}>{type.value}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="w-full sm:w-auto sm:min-w-[180px]">
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">نوع پاسخ</label>
            <Select onValueChange={(value) => handleFilterChange('responseType', value === 'ALL' ? undefined : value as AuditLogFilter['responseType'])}>
              <SelectTrigger>
                <SelectValue placeholder="همه" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">همه</SelectItem>
                <SelectItem value="SUCCESS">موفق</SelectItem>
                <SelectItem value="HANDLED_ERROR">خطای مدیریت شده</SelectItem>
                <SelectItem value="UNHANDLED_ERROR">خطای مدیریت نشده</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="w-full sm:w-auto sm:min-w-[180px]">
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">نوع شیء</label>
            <Select onValueChange={(value) => handleFilterChange('objectType', value === 'ALL' ? undefined : value)}>
              <SelectTrigger>
                <SelectValue placeholder="همه" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">همه</SelectItem>
                {objectTypes.map((type) => (
                  <SelectItem key={type.key} value={type.key}>{type.value}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="w-full sm:w-auto sm:min-w-[150px]">
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">آخرین N روز</label>
            <Input
              type="number"
              placeholder="مثلاً 7"
              value={filters.lastNDays || ''}
              onChange={(e) => handleFilterChange('lastNDays', e.target.value ? parseInt(e.target.value) : undefined)}
              className="text-sm"
            />
          </div>

          <div className="w-full sm:w-auto sm:min-w-[150px]">
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">شناسه تریگر</label>
            <Input
              placeholder="شناسه کاربر"
              value={filters.triggerId || ''}
              onChange={(e) => handleFilterChange('triggerId', e.target.value || undefined)}
              className="text-sm"
            />
          </div>

          <div className="w-full sm:w-auto sm:min-w-[150px]">
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">شناسه شیء</label>
            <Input
              placeholder="شناسه شیء"
              value={filters.objectId || ''}
              onChange={(e) => handleFilterChange('objectId', e.target.value || undefined)}
              className="text-sm"
            />
          </div>

          <div className="w-full sm:w-auto sm:min-w-[150px] flex items-end">
            <div className="flex gap-2 w-full">
              <Button
                onClick={clearFilters}
                variant="outline"
                size="sm"
                className="flex-1 sm:flex-initial"
              >
                پاک کردن
              </Button>
              <Button
                onClick={() => loadAuditLogs()}
                variant="outline"
                size="sm"
                className="flex-1 sm:flex-initial"
                disabled={loading}
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <ResponsiveTable>
        <table className="w-full min-w-[1000px]">
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                تاریخ
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                نوع عملیات
              </th>
              {/* <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                نوع شیء
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                تریگر
              </th> */}
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                وضعیت
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                IP
              </th>
              <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                عملیات
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {logs.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-3 sm:px-4 py-8 sm:py-12 text-center text-gray-500 text-sm">
                  هیچ لاگی یافت نشد
                </td>
              </tr>
            ) : (
              logs.map((log, index) => {
                const badge = getResponseTypeBadge(log.responseType);
                return (
                  <tr key={log.correlationId || index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-800 whitespace-nowrap">
                      {formatDate(log.createdAt)}
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-800">
                      <span className="block max-w-[150px] truncate" title={log.actionTypeAlies || log.actionType}>
                        {log.actionTypeAlies || log.actionType}
                      </span>
                    </td>
                    {/* <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-800">
                      {log.objectType || '-'}
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-800">
                      {log.triggerInfo ? (
                        <span className="block max-w-[150px] truncate" title={`${log.triggerInfo.name || ''} ${log.triggerInfo.family || ''}`}>
                          {log.triggerInfo.name || ''} {log.triggerInfo.family || ''}
                        </span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td> */}
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${badge.className}`}>
                        {badge.label}
                      </span>
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-600 whitespace-nowrap">
                      {log.ip || '-'}
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs whitespace-nowrap">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleViewDetails(log)}
                        className="text-xs px-2 py-1 h-auto"
                        title="مشاهده جزئیات"
                      >
                        <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                      </Button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </ResponsiveTable>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="p-3 sm:p-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-gray-600">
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
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (pagination.page <= 3) {
                  pageNum = i + 1;
                } else if (pagination.page >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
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
                    className="min-w-[32px]"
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
              disabled={pagination.page >= totalPages || loading}
            >
              بعدی
            </Button>
          </div>
        </div>
      )}

      {/* Detail Dialog */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>جزئیات لاگ ممیزی</DialogTitle>
          </DialogHeader>
          {selectedLog && (
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-gray-700">نوع عملیات:</label>
                  <p className="text-gray-800">{selectedLog.actionTypeAlies || selectedLog.actionType}</p>
                </div>
                <div>
                  <label className="font-semibold text-gray-700">نوع پاسخ:</label>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getResponseTypeBadge(selectedLog.responseType).className}`}>
                    {getResponseTypeBadge(selectedLog.responseType).label}
                  </span>
                </div>
                <div>
                  <label className="font-semibold text-gray-700">نوع شیء:</label>
                  <p className="text-gray-800">{selectedLog.objectType || '-'}</p>
                </div>
                <div>
                  <label className="font-semibold text-gray-700">شناسه شیء:</label>
                  <p className="text-gray-800 font-mono text-xs">{selectedLog.objectId || '-'}</p>
                </div>
                <div>
                  <label className="font-semibold text-gray-700">تریگر:</label>
                  <p className="text-gray-800">
                    {selectedLog.triggerInfo ? `${selectedLog.triggerInfo.name || ''} ${selectedLog.triggerInfo.family || ''}` : '-'}
                  </p>
                </div>
                <div>
                  <label className="font-semibold text-gray-700">شناسه تریگر:</label>
                  <p className="text-gray-800 font-mono text-xs">{selectedLog.triggerId || '-'}</p>
                </div>
                <div>
                  <label className="font-semibold text-gray-700">IP:</label>
                  <p className="text-gray-800">{selectedLog.ip || '-'}</p>
                </div>
                <div>
                  <label className="font-semibold text-gray-700">تاریخ ایجاد:</label>
                  <p className="text-gray-800">{formatDate(selectedLog.createdAt)}</p>
                </div>
                <div>
                  <label className="font-semibold text-gray-700">Correlation ID:</label>
                  <p className="text-gray-800 font-mono text-xs">{selectedLog.correlationId || '-'}</p>
                </div>
                {selectedLog.errorKey && (
                  <div>
                    <label className="font-semibold text-gray-700">کلید خطا:</label>
                    <p className="text-gray-800">{selectedLog.errorKey}</p>
                  </div>
                )}
              </div>
              {selectedLog.message && (
                <div>
                  <label className="font-semibold text-gray-700">پیام:</label>
                  <p className="text-gray-800">{selectedLog.message}</p>
                </div>
              )}
              {selectedLog.requestData && Object.keys(selectedLog.requestData).length > 0 && (
                <div>
                  <label className="font-semibold text-gray-700">داده‌های درخواست:</label>
                  <pre className="bg-gray-50 p-3 rounded text-xs overflow-x-auto mt-1">
                    {JSON.stringify(selectedLog.requestData, null, 2)}
                  </pre>
                </div>
              )}
              {selectedLog.responseData && Object.keys(selectedLog.responseData).length > 0 && (
                <div>
                  <label className="font-semibold text-gray-700">داده‌های پاسخ:</label>
                  <pre className="bg-gray-50 p-3 rounded text-xs overflow-x-auto mt-1">
                    {JSON.stringify(selectedLog.responseData, null, 2)}
                  </pre>
                </div>
              )}
              {selectedLog.extra && Object.keys(selectedLog.extra).length > 0 && (
                <div>
                  <label className="font-semibold text-gray-700">اطلاعات اضافی:</label>
                  <pre className="bg-gray-50 p-3 rounded text-xs overflow-x-auto mt-1">
                    {JSON.stringify(selectedLog.extra, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

