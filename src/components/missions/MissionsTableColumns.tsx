import { Typography, Chip, IconButton, Box, Select, MenuItem, FormControl } from '@mui/material';
import { Edit, Trash2 } from 'lucide-react';
import { Mission, MissionStatus } from '@/interfaces/mission';
import { formatPersianDate } from '@/utils/persian-date';
import { getValidStatusTransitions } from '@/utils/mission-status-state-machine';

export interface MissionsTableColumn {
  key: string;
  label: string;
  render: (
    mission: Mission,
    onEdit?: (mission: Mission) => void,
    onDelete?: (mission: Mission) => void,
    onStatusChange?: (mission: Mission, newStatus: MissionStatus) => void,
    getStatusLabel?: (status: MissionStatus) => string,
    getMissionTypeName?: (typeId: string | null) => string
  ) => React.ReactNode;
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

const STATUS_COLORS: Record<MissionStatus, 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'> = {
  PENDING: 'warning',
  CHECKED: 'info',
  CHECKPAUSED: 'warning',
  ACTIVE: 'success',
  UPDATABLE: 'secondary',
  PAUSED: 'default',
  COMPLETED: 'success',
  CANCELLED: 'error',
};

const getStatusBadge = (status: MissionStatus, getStatusLabel: (status: MissionStatus) => string) => {
  return (
    <Chip
      label={getStatusLabel(status)}
      color={STATUS_COLORS[status]}
      size="small"
      sx={{
        fontWeight: 'medium',
      }}
    />
  );
};

export const missionsTableColumns: MissionsTableColumn[] = [
  {
    key: 'title',
    label: 'عنوان',
    render: (mission: Mission) => (
      <Box>
        <Typography variant="body2" fontWeight="medium">
          {mission.title}
        </Typography>
        {mission.description && (
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
            {mission.description.length > 50 
              ? `${mission.description.substring(0, 50)}...` 
              : mission.description}
          </Typography>
        )}
      </Box>
    ),
  },
  {
    key: 'type',
    label: 'نوع',
    render: (mission: Mission, _onEdit, _onDelete, _onStatusChange, _getStatusLabel, getMissionTypeName) => (
      <Typography variant="body2">
        {getMissionTypeName ? getMissionTypeName(mission.typeId) : mission.typeId || '-'}
      </Typography>
    ),
  },
  {
    key: 'status',
    label: 'وضعیت',
    render: (mission: Mission, _onEdit, _onDelete, onStatusChange, getStatusLabel) => {
      const validTransitions = getValidStatusTransitions(mission.status);
      const canChangeStatus = validTransitions.length > 0;
      
      return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {getStatusBadge(mission.status, getStatusLabel || ((s) => s))}
          {canChangeStatus && onStatusChange && (
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <Select
                value={mission.status}
                onChange={(e) => onStatusChange(mission, e.target.value as MissionStatus)}
                size="small"
                sx={{
                  height: '28px',
                  fontSize: '0.75rem',
                  '& .MuiSelect-select': {
                    py: 0.5,
                  },
                }}
              >
                <MenuItem value={mission.status} disabled>
                  {getStatusLabel ? getStatusLabel(mission.status) : mission.status} (فعلی)
                </MenuItem>
                {validTransitions
                  .filter((status) => status !== mission.status)
                  .map((status) => {
                    const option = STATUS_OPTIONS.find(opt => opt.value === status);
                    return option ? (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ) : null;
                  })
                  .filter(Boolean)}
              </Select>
            </FormControl>
          )}
        </Box>
      );
    },
  },
  {
    key: 'budget',
    label: 'بودجه',
    render: (mission: Mission) => (
      <Typography variant="body2" fontWeight="medium">
        {mission.budget !== null && mission.budget !== undefined
          ? `${mission.budget.toLocaleString()} تومان`
          : '-'}
      </Typography>
    ),
  },
  {
    key: 'dates',
    label: 'زمان',
    render: (mission: Mission) => (
      <Box>
        {mission.startTime && (
          <Typography variant="caption" display="block">
            شروع: {formatPersianDate(mission.startTime, true)}
          </Typography>
        )}
        {mission.endTime && (
          <Typography variant="caption" display="block">
            پایان: {formatPersianDate(mission.endTime, true)}
          </Typography>
        )}
      </Box>
    ),
  },
  {
    key: 'createdAt',
    label: 'تاریخ ایجاد',
    render: (mission: Mission) => (
      <Typography variant="body2">
        {formatPersianDate(mission.createdAt)}
      </Typography>
    ),
  },
  {
    key: 'actions',
    label: 'عملیات',
    render: (mission: Mission, onEdit, onDelete) => (
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
        <IconButton
          size="small"
          onClick={() => onEdit?.(mission)}
          sx={{
            color: '#dc2626',
            '&:hover': {
              bgcolor: 'rgba(220, 38, 38, 0.1)',
            },
          }}
          title="ویرایش"
        >
          <Edit size={18} />
        </IconButton>
        <IconButton
          size="small"
          onClick={() => onDelete?.(mission)}
          sx={{
            color: '#dc2626',
            '&:hover': {
              bgcolor: 'rgba(220, 38, 38, 0.1)',
            },
          }}
          title="حذف"
        >
          <Trash2 size={18} />
        </IconButton>
      </Box>
    ),
  },
];

