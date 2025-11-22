import { Typography, Chip, IconButton, Box, Select, MenuItem, FormControl } from '@mui/material';
import { Edit, Trash2 } from 'lucide-react';
import { Campaign, CampaignStatus } from '@/interfaces/campaign';
import { formatPersianDate } from '@/utils/persian-date';

export interface CampaignsTableColumn {
  key: string;
  label: string;
  render: (
    campaign: Campaign,
    onEdit?: (campaign: Campaign) => void,
    onDelete?: (campaign: Campaign) => void,
    onStatusChange?: (campaign: Campaign, newStatus: CampaignStatus) => void,
    getStatusLabel?: (status: CampaignStatus) => string
  ) => React.ReactNode;
}

const STATUS_OPTIONS: { value: CampaignStatus; label: string }[] = [
  { value: 'PENDING', label: 'در انتظار' },
  { value: 'CHECK', label: 'بررسی' },
  { value: 'CHECKPAUSED', label: 'بررسی متوقف' },
  { value: 'ACTIVE', label: 'فعال' },
  { value: 'PAUSED', label: 'متوقف شده' },
  { value: 'CANCELLED', label: 'لغو شده' },
  { value: 'COMPLETED', label: 'تکمیل شده' },
];

const STATUS_COLORS: Record<CampaignStatus, 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'> = {
  PENDING: 'warning',
  CHECK: 'info',
  CHECKPAUSED: 'warning',
  ACTIVE: 'success',
  PAUSED: 'default',
  CANCELLED: 'error',
  COMPLETED: 'success',
};

const getStatusBadge = (status: CampaignStatus, getStatusLabel: (status: CampaignStatus) => string) => {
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

export const campaignsTableColumns: CampaignsTableColumn[] = [
  {
    key: 'title',
    label: 'عنوان',
    render: (campaign: Campaign) => (
      <Box>
        <Typography variant="body2" fontWeight="medium">
          {campaign.title || '-'}
        </Typography>
        {campaign.description && (
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
            {campaign.description.length > 50 
              ? `${campaign.description.substring(0, 50)}...` 
              : campaign.description}
          </Typography>
        )}
      </Box>
    ),
  },
  {
    key: 'status',
    label: 'وضعیت',
    render: (campaign: Campaign, _onEdit, _onDelete, onStatusChange, getStatusLabel) => {
      return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {getStatusBadge(campaign.status, getStatusLabel || ((s) => s))}
          {onStatusChange && (
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <Select
                value={campaign.status}
                onChange={(e) => onStatusChange(campaign, e.target.value as CampaignStatus)}
                size="small"
                sx={{
                  height: '28px',
                  fontSize: '0.75rem',
                  '& .MuiSelect-select': {
                    py: 0.5,
                  },
                }}
              >
                <MenuItem value={campaign.status} disabled>
                  {getStatusLabel ? getStatusLabel(campaign.status) : campaign.status} (فعلی)
                </MenuItem>
                {STATUS_OPTIONS.filter((option) => option.value !== campaign.status).map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        </Box>
      );
    },
  },
  {
    key: 'dates',
    label: 'تاریخ شروع/پایان',
    render: (campaign: Campaign) => (
      <Box>
        <Typography variant="caption" display="block">
          شروع: {formatPersianDate(campaign.startAtDate)}
        </Typography>
        <Typography variant="caption" display="block">
          پایان: {formatPersianDate(campaign.endAtDate)}
        </Typography>
      </Box>
    ),
  },
  {
    key: 'group',
    label: 'گروه',
    render: (campaign: Campaign) => (
      <Typography variant="body2">
        {campaign.group?.title || '-'}
      </Typography>
    ),
  },
  {
    key: 'isAutoCreated',
    label: 'نوع',
    render: (campaign: Campaign) => (
      <Chip
        label={campaign.isAutoCreated ? 'خودکار' : 'دستی'}
        color={campaign.isAutoCreated ? 'info' : 'default'}
        size="small"
      />
    ),
  },
  {
    key: 'createdAt',
    label: 'تاریخ ایجاد',
    render: (campaign: Campaign) => (
      <Typography variant="body2">
        {formatPersianDate(campaign.createdAt)}
      </Typography>
    ),
  },
  {
    key: 'actions',
    label: 'عملیات',
    render: (campaign: Campaign, onEdit, onDelete) => (
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
        <IconButton
          size="small"
          onClick={() => onEdit?.(campaign)}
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
          onClick={() => onDelete?.(campaign)}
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

