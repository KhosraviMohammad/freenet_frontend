import { Typography, Chip, IconButton, Box } from '@mui/material';
import { Edit, Trash2 } from 'lucide-react';
import { PointType } from '@/interfaces/point';

export interface PointTypesTableColumn {
  key: string;
  label: string;
  render: (pointType: PointType, onEdit?: (pointType: PointType) => void, onDelete?: (pointType: PointType) => void) => React.ReactNode;
}

const getStatusBadge = (isActive: boolean) => {
  return (
    <Chip
      label={isActive ? 'فعال' : 'غیرفعال'}
      color={isActive ? 'success' : 'default'}
      size="small"
      sx={{
        fontWeight: 'medium',
      }}
    />
  );
};

export const pointTypesTableColumns: PointTypesTableColumn[] = [
  {
    key: 'title',
    label: 'عنوان',
    render: (pointType: PointType) => (
      <Typography variant="body2" fontWeight="medium">
        {pointType.title}
      </Typography>
    ),
  },
  {
    key: 'isActive',
    label: 'وضعیت',
    render: (pointType: PointType) => getStatusBadge(pointType.isActive),
  },
  {
    key: 'actions',
    label: 'عملیات',
    render: (pointType: PointType, onEdit?: (pointType: PointType) => void, onDelete?: (pointType: PointType) => void) => (
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
        <IconButton
          size="small"
          onClick={() => onEdit?.(pointType)}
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
          onClick={() => onDelete?.(pointType)}
          sx={{
            color: '#800020',
            '&:hover': {
              bgcolor: 'rgba(128, 0, 32, 0.1)',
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

