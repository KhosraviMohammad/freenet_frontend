import { Typography, Chip, IconButton, Box } from '@mui/material';
import { Edit, Trash2 } from 'lucide-react';
import { Reward, RewardStatus } from '@/interfaces/reward';

export interface RewardsTableColumn {
  key: string;
  label: string;
  render: (reward: Reward, onEdit?: (reward: Reward) => void, onDelete?: (reward: Reward) => void) => React.ReactNode;
}

const getStatusBadge = (status: RewardStatus) => {
  return (
    <Chip
      label={status === RewardStatus.ACTIVE ? 'فعال' : 'در انتظار'}
      color={status === RewardStatus.ACTIVE ? 'success' : 'default'}
      size="small"
      sx={{
        fontWeight: 'medium',
      }}
    />
  );
};

export const rewardsTableColumns: RewardsTableColumn[] = [
  {
    key: 'name',
    label: 'نام',
    render: (reward: Reward) => (
      <Typography variant="body2" fontWeight="medium">
        {reward.name}
      </Typography>
    ),
  },
  {
    key: 'description',
    label: 'توضیحات',
    render: (reward: Reward) => (
      <Typography variant="body2" color="text.secondary">
        {reward.description || '-'}
      </Typography>
    ),
  },
  {
    key: 'pointAmount',
    label: 'مقدار امتیاز',
    render: (reward: Reward) => (
      <Typography variant="body2" fontWeight="medium">
        {reward.pointAmount.toLocaleString()}
      </Typography>
    ),
  },
  {
    key: 'status',
    label: 'وضعیت',
    render: (reward: Reward) => getStatusBadge(reward.status),
  },
  {
    key: 'config',
    label: 'تنظیمات',
    render: (reward: Reward) => (
      <Chip
        label={reward.config ? 'دارد' : 'ندارد'}
        color={reward.config ? 'primary' : 'default'}
        size="small"
      />
    ),
  },
  {
    key: 'actions',
    label: 'عملیات',
    render: (reward: Reward, onEdit?: (reward: Reward) => void, onDelete?: (reward: Reward) => void) => (
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
        <IconButton
          size="small"
          onClick={() => onEdit?.(reward)}
          sx={{
            color: '#800020',
            '&:hover': {
              bgcolor: 'rgba(128, 0, 32, 0.1)',
            },
          }}
          title="ویرایش"
        >
          <Edit size={18} />
        </IconButton>
        <IconButton
          size="small"
          onClick={() => onDelete?.(reward)}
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

