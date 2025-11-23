import { Typography, IconButton, Box } from '@mui/material';
import { Edit, Trash2 } from 'lucide-react';
import { CampaignGroup } from '@/interfaces/campaign';
import { formatPersianDate } from '@/utils/persian-date';

export interface CampaignGroupsTableColumn {
  key: string;
  label: string;
  render: (
    campaignGroup: CampaignGroup,
    onEdit?: (campaignGroup: CampaignGroup) => void,
    onDelete?: (campaignGroup: CampaignGroup) => void,
  ) => React.ReactNode;
}

export const campaignGroupsTableColumns: CampaignGroupsTableColumn[] = [
  {
    key: 'title',
    label: 'عنوان',
    render: (campaignGroup: CampaignGroup) => (
      <Box>
        <Typography variant="body2" fontWeight="medium">
          {campaignGroup.title || '-'}
        </Typography>
        {campaignGroup.description && (
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
            {campaignGroup.description.length > 50 
              ? `${campaignGroup.description.substring(0, 50)}...` 
              : campaignGroup.description}
          </Typography>
        )}
      </Box>
    ),
  },
  {
    key: 'description',
    label: 'توضیحات',
    render: (campaignGroup: CampaignGroup) => (
      <Typography variant="body2" sx={{ maxWidth: 300 }}>
        {campaignGroup.description || '-'}
      </Typography>
    ),
  },
  {
    key: 'createdAt',
    label: 'تاریخ ایجاد',
    render: (campaignGroup: CampaignGroup) => (
      <Typography variant="body2">
        {formatPersianDate(campaignGroup.createdAt)}
      </Typography>
    ),
  },
  {
    key: 'updatedAt',
    label: 'آخرین بروزرسانی',
    render: (campaignGroup: CampaignGroup) => (
      <Typography variant="body2">
        {formatPersianDate(campaignGroup.updatedAt)}
      </Typography>
    ),
  },
  {
    key: 'actions',
    label: 'عملیات',
    render: (campaignGroup: CampaignGroup, onEdit, onDelete) => (
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
        <IconButton
          size="small"
          onClick={() => onEdit?.(campaignGroup)}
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
          onClick={() => onDelete?.(campaignGroup)}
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

