'use client';

import { useState, useEffect, useCallback } from 'react';
import { Mission, MissionStatus, GetMissionsRequest } from '@/interfaces';
import { missionService } from '@/services/mission';
import { formatPersianDate } from '@/utils/persian-date';
import { getValidStatusTransitions, getStatusTransitionRequirements, getStatusTransitionReason } from '@/utils/mission-status-state-machine';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { ResponsiveTable } from '@/components/ui/responsive-table';
import { Edit, Trash2, RefreshCw } from 'lucide-react';
import DeleteConfirmationModal from './DeleteConfirmationModal';

interface MissionsTableProps {
  refreshTrigger?: number;
  onEdit?: (mission: Mission) => void;
  onCreate?: () => void;
}

const STATUS_OPTIONS: { value: MissionStatus; label: string }[] = [
  { value: 'PENDING', label: 'در انتظار' },
  { value: 'CHECKED', label: 'بررسی شده' },
  { value: 'CHECKPAUSED', label: 'بررسی متوقف' },
  { value: 'ACTIVE', label: 'فعال' },
  { value: 'UPDATABLE', label: 'قابل بروزرسانی' },
  { value: 'PAUSED', label: 'متوقف شده' },
  { value: 'COMPLETED', label: 'تکمیل شده' },
  { value: 'CANCELLED', label: 'لغو شده' },
];

const STATUS_STYLES: Record<MissionStatus, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  CHECKED: 'bg-blue-100 text-blue-800',
  CHECKPAUSED: 'bg-orange-100 text-orange-800',
  ACTIVE: 'bg-green-100 text-green-800',
  UPDATABLE: 'bg-purple-100 text-purple-800',
  PAUSED: 'bg-gray-100 text-gray-800',
  COMPLETED: 'bg-teal-100 text-teal-800',
  CANCELLED: 'bg-red-100 text-red-800',
};

export default function MissionsTable({ refreshTrigger, onEdit, onCreate }: MissionsTableProps) {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<GetMissionsRequest>({
    page: 1,
    limit: 10,
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [totalPages, setTotalPages] = useState(0);
  const [total, setTotal] = useState(0);
  const [missionConfigs, setMissionConfigs] = useState<{ missionTypes: { id: string; name: string }[] } | null>(null);
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    mission: Mission | null;
    isLoading: boolean;
  }>({
    isOpen: false,
    mission: null,
    isLoading: false,
  });

  const loadMissions = useCallback(async () => {
    try {
      setLoading(true);
      const response = await missionService.getMissions(filters);
      setMissions(response.data);
      setTotalPages(response.totalPages);
      setTotal(response.total);
    } catch (error) {
      console.error('Error loading missions:', error);
      toast.error('خطا در بارگذاری ماموریت‌ها');
      setMissions([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const loadMissionConfigs = useCallback(async () => {
    try {
      const configs = await missionService.getMissionConfigs();
      // Validate that configs has the expected structure
      if (configs && (configs.missionTypes || configs.missionTargetTypes)) {
        setMissionConfigs(configs);
      } else {
        console.warn('Mission configs response is empty or invalid:', configs);
        // Don't show error for empty response, just set to null
        setMissionConfigs(null);
      }
    } catch (error: unknown) {
      // Log full error details for debugging
      console.error('Error loading mission configs:', {
        error,
        errorType: typeof error,
        errorKeys: error && typeof error === 'object' ? Object.keys(error) : [],
        errorString: String(error),
        errorJSON: JSON.stringify(error, null, 2)
      });
      
      // Extract error message
      let errorMessage = 'خطا در بارگذاری تنظیمات ماموریت';
      if (error) {
        if (typeof error === 'object' && error !== null) {
          if ('message' in error && typeof error.message === 'string') {
            errorMessage = error.message;
          } else if ('statusCode' in error && typeof error.statusCode === 'number') {
            errorMessage = `خطا در بارگذاری تنظیمات (کد: ${error.statusCode})`;
          } else if (Object.keys(error).length === 0) {
            errorMessage = 'پاسخ خالی از سرور دریافت شد';
          }
        } else if (typeof error === 'string') {
          errorMessage = error;
        }
      }
      
      toast.error(errorMessage);
      setMissionConfigs(null);
    }
  }, []);

  useEffect(() => {
    loadMissions();
  }, [filters, loadMissions]);

  useEffect(() => {
    loadMissionConfigs();
  }, [loadMissionConfigs]);

  useEffect(() => {
    if (refreshTrigger !== undefined && refreshTrigger > 0) {
      loadMissions();
    }
  }, [refreshTrigger, loadMissions]);

  const handleSearch = () => {
    setFilters({ ...filters, title: searchTerm, page: 1 });
  };

  const handleStatusFilter = (status: string) => {
    if (status === 'all') {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { status: _, ...rest } = filters;
      setFilters({ ...rest, page: 1 });
    } else {
      setFilters({ ...filters, status: status as MissionStatus, page: 1 });
    }
  };

  const handleMissionTypeFilter = (missionTypeId: string) => {
    if (missionTypeId === 'all') {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { missionTypeId: _, ...rest } = filters;
      setFilters({ ...rest, page: 1 });
    } else {
      setFilters({ ...filters, missionTypeId, page: 1 });
    }
  };

  const handlePageChange = (newPage: number) => {
    setFilters({ ...filters, page: newPage });
  };

  const handleDelete = async () => {
    if (!deleteModal.mission) return;

    try {
      setDeleteModal({ ...deleteModal, isLoading: true });
      await missionService.deleteMission(deleteModal.mission.id);
      toast.success('ماموریت با موفقیت حذف شد');
      setDeleteModal({ isOpen: false, mission: null, isLoading: false });
      loadMissions();
    } catch (error) {
      console.error('Error deleting mission:', error);
      toast.error('خطا در حذف ماموریت');
      setDeleteModal({ ...deleteModal, isLoading: false });
    }
  };

  const handleStatusChange = async (mission: Mission, newStatus: MissionStatus) => {
    // Validate transition using state machine
    const validTransitions = getValidStatusTransitions(mission.status);
    if (!validTransitions.includes(newStatus)) {
      toast.error(`تغییر وضعیت از "${getStatusLabel(mission.status)}" به "${getStatusLabel(newStatus)}" مجاز نیست`);
      return;
    }

    // Check requirements
    const requirements = getStatusTransitionRequirements(mission.status, newStatus);
    
    if (requirements.requiresPointId && !mission.pointId) {
      toast.error('برای تغییر وضعیت به "بررسی شده"، ماموریت باید دارای شناسه امتیاز باشد');
      return;
    }

    // Note: Campaign restriction check would require campaign info in Mission interface
    // This will be handled by the backend and error will be shown

    try {
      await missionService.updateMissionStatus(mission.id, { status: newStatus });
      const reason = getStatusTransitionReason(mission.status, newStatus);
      toast.success(reason || 'وضعیت ماموریت با موفقیت تغییر کرد');
      loadMissions();
    } catch (error: unknown) {
      console.error('Error updating mission status:', error);
      
      // Extract error message (could be string or array)
      let errorMessage = '';
      let statusCode: number | undefined;
      
      if (error && typeof error === 'object' && error !== null) {
        if ('message' in error) {
          if (Array.isArray(error.message)) {
            errorMessage = error.message.join(', ');
          } else if (typeof error.message === 'string') {
            errorMessage = error.message;
          }
        }
        if ('statusCode' in error && typeof error.statusCode === 'number') {
          statusCode = error.statusCode;
        }
      }
      
      // Handle specific error messages
      if (statusCode === 400) {
        if (errorMessage.includes('STATUS_CHANGE_INVALID') || errorMessage.includes('تغییر وضعیت')) {
          toast.error('تغییر وضعیت از وضعیت فعلی به وضعیت جدید مجاز نیست');
        } else if (errorMessage.includes('MISSION_POINT_ID_NOT_FOUND') || errorMessage.includes('pointId')) {
          toast.error('برای تغییر وضعیت به "بررسی شده"، ماموریت باید دارای شناسه امتیاز باشد');
        } else if (errorMessage.includes('MISSION_STATUS_CANNOT_CHANGE_IN_CAMPAIGN') || errorMessage.includes('کمپین')) {
          toast.error('نمی‌توان وضعیت ماموریت را تغییر داد زیرا در یک کمپین قرار دارد');
        } else if (errorMessage) {
          toast.error(errorMessage);
        } else {
          toast.error('خطا در تغییر وضعیت ماموریت');
        }
      } else if (statusCode === 404) {
        toast.error('ماموریت یافت نشد');
      } else if (statusCode === 401 || statusCode === 403) {
        toast.error('شما مجوز تغییر وضعیت ماموریت را ندارید');
      } else {
        toast.error('خطا در تغییر وضعیت ماموریت');
      }
    }
  };

  const getStatusLabel = (status: MissionStatus) => {
    return STATUS_OPTIONS.find(s => s.value === status)?.label || status;
  };

  const getMissionTypeName = (typeId: string | null) => {
    if (!typeId) return '-';
    return missionConfigs?.missionTypes.find(t => t.id === typeId)?.name || typeId;
  };

  const columns = [
    {
      key: 'title',
      label: 'عنوان',
      render: (mission: Mission) => (
        <div>
          <div className="font-medium">{mission.title}</div>
          {mission.description && (
            <div className="text-sm text-gray-500 truncate max-w-xs">{mission.description}</div>
          )}
        </div>
      ),
    },
    {
      key: 'type',
      label: 'نوع',
      render: (mission: Mission) => (
        <span className="text-sm">{getMissionTypeName(mission.typeId)}</span>
      ),
    },
    {
      key: 'status',
      label: 'وضعیت',
      render: (mission: Mission) => {
        const validTransitions = getValidStatusTransitions(mission.status);
        const canChangeStatus = validTransitions.length > 0;
        
        return (
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${STATUS_STYLES[mission.status]}`}>
              {getStatusLabel(mission.status)}
            </span>
            {canChangeStatus ? (
              <Select
                value={mission.status}
                onValueChange={(value) => handleStatusChange(mission, value as MissionStatus)}
              >
                <SelectTrigger className="w-8 h-8 p-0 border-0">
                  <RefreshCw className="h-4 w-4" />
                </SelectTrigger>
                <SelectContent>
                  {/* Current status (disabled) */}
                  <SelectItem value={mission.status} disabled>
                    {getStatusLabel(mission.status)} (فعلی)
                  </SelectItem>
                  {/* Valid transitions */}
                  {validTransitions
                    .filter((status) => status !== mission.status)
                    .map((status) => {
                      const option = STATUS_OPTIONS.find(opt => opt.value === status);
                      return option ? (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ) : null;
                    })
                    .filter(Boolean)}
                </SelectContent>
              </Select>
            ) : (
              <span className="text-xs text-gray-400" title="این وضعیت نهایی است و قابل تغییر نیست">
                -
              </span>
            )}
          </div>
        );
      },
    },
    {
      key: 'budget',
      label: 'بودجه',
      render: (mission: Mission) => (
        <span className="text-sm font-medium">
          {mission.budget !== null && mission.budget !== undefined 
            ? `${mission.budget.toLocaleString()} تومان` 
            : '-'}
        </span>
      ),
    },
    {
      key: 'dates',
      label: 'زمان',
      render: (mission: Mission) => (
        <div className="text-sm">
          <div>شروع: {formatPersianDate(mission.startTime, true)}</div>
          <div>پایان: {formatPersianDate(mission.endTime, true)}</div>
        </div>
      ),
    },
    {
      key: 'createdAt',
      label: 'تاریخ ایجاد',
      render: (mission: Mission) => (
        <span className="text-sm">{formatPersianDate(mission.createdAt)}</span>
      ),
    },
    {
      key: 'actions',
      label: 'عملیات',
      render: (mission: Mission) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => onEdit?.(mission)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="text-red-600 hover:text-red-700"
            onClick={() => setDeleteModal({ isOpen: true, mission, isLoading: false })}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      {/* Filters */}
      <div className="mb-6 space-y-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <Input
              placeholder="جستجو بر اساس عنوان..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <Button onClick={handleSearch}>جستجو</Button>
          {onCreate && (
            <Button onClick={onCreate} variant="default">
              ماموریت جدید
            </Button>
          )}
        </div>

        <div className="flex gap-4">
          <Select value={filters.status || 'all'} onValueChange={handleStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="وضعیت" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">همه وضعیت‌ها</SelectItem>
              {STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {missionConfigs && (
            <Select value={filters.missionTypeId || 'all'} onValueChange={handleMissionTypeFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="نوع ماموریت" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">همه انواع</SelectItem>
                {missionConfigs.missionTypes.map((type) => (
                  <SelectItem key={type.id} value={type.id}>
                    {type.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>
      </div>

      {/* Table */}
      <ResponsiveTable>
        <table className="w-full min-w-[1000px]">
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-4 py-3 text-right text-xs font-semibold text-gray-900 whitespace-nowrap"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-gray-500 text-sm">
                  در حال بارگذاری...
                </td>
              </tr>
            ) : missions.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-gray-500 text-sm">
                  ماموریتی یافت نشد
                </td>
              </tr>
            ) : (
              missions.map((mission) => (
                <tr key={mission.id} className="hover:bg-gray-50 transition-colors">
                  {columns.map((column) => (
                    <td key={column.key} className="px-4 py-3 text-xs text-gray-900">
                      {column.render(mission)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </ResponsiveTable>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex justify-center items-center gap-4">
          <Button
            variant="outline"
            onClick={() => handlePageChange(filters.page! - 1)}
            disabled={filters.page === 1}
          >
            قبلی
          </Button>
          <span className="text-sm text-gray-600">
            صفحه {filters.page} از {totalPages} (مجموع: {total})
          </span>
          <Button
            variant="outline"
            onClick={() => handlePageChange(filters.page! + 1)}
            disabled={filters.page === totalPages}
          >
            بعدی
          </Button>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, mission: null, isLoading: false })}
        onConfirm={handleDelete}
        title="حذف ماموریت"
        message={`آیا از حذف ماموریت "${deleteModal.mission?.title}" اطمینان دارید؟`}
        isLoading={deleteModal.isLoading}
      />
    </div>
  );
}

