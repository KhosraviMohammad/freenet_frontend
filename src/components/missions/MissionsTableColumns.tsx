import { Typography, Chip, IconButton, Box } from '@mui/material';
import { Edit, Trash2, RefreshCw } from 'lucide-react';
import { Mission, MissionStatus } from '@/interfaces/mission';
import { formatPersianDate } from '@/utils/persian-date';
import { STATUS_COLORS } from '@/constants/missionStatus';

export interface MissionsTableColumn {
  key: string;
  label: string;
  render: (
    mission: Mission,
    onEdit?: (mission: Mission) => void,
    onDelete?: (mission: Mission) => void,
    onStatusChangeClick?: (mission: Mission) => void,
    getStatusLabel?: (status: MissionStatus) => string,
    isContentProvider?: boolean
  ) => React.ReactNode;
}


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
    key: 'status',
    label: 'وضعیت',
    render: (mission: Mission, _onEdit, _onDelete, _onStatusChangeClick, getStatusLabel) => {
      return (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {getStatusBadge(mission.status, getStatusLabel || ((s) => s))}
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
    render: (mission: Mission, onEdit, onDelete, onStatusChangeClick, _getStatusLabel, isContentProvider) => (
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
        {!isContentProvider && (
          <IconButton
            size="small"
            onClick={() => onStatusChangeClick?.(mission)}
            sx={{
              color: '#800020',
              '&:hover': {
                bgcolor: 'rgba(128, 0, 32, 0.1)',
              },
            }}
            title="تغییر وضعیت"
          >
            <RefreshCw size={18} />
          </IconButton>
        )}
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

