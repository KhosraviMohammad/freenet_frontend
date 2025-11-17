import { Typography, Chip, IconButton, Box } from '@mui/material';
import { Edit, Trash2 } from 'lucide-react';
import { Point } from '@/interfaces/point';

export interface PointsTableColumn {
  key: string;
  label: string;
  render: (point: Point, onEdit?: (point: Point) => void, onDelete?: (point: Point) => void) => React.ReactNode;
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

export const pointsTableColumns: PointsTableColumn[] = [
  {
    key: 'title',
    label: 'عنوان',
    render: (point: Point) => (
      <Typography variant="body2" fontWeight="medium">
        {point.title}
      </Typography>
    ),
  },
  {
    key: 'value',
    label: 'مقدار',
    render: (point: Point) => (
      <Typography variant="body2" fontWeight="medium">
        {point.value.toLocaleString()}
      </Typography>
    ),
  },
  {
    key: 'isActive',
    label: 'وضعیت',
    render: (point: Point) => getStatusBadge(point.isActive),
  },
  {
    key: 'pointType',
    label: 'نوع امتیاز',
    render: (point: Point) => (
      <Typography variant="body2">
        {point.pointType?.title || '-'}
      </Typography>
    ),
  },
  {
    key: 'actions',
    label: 'عملیات',
    render: (point: Point, onEdit?: (point: Point) => void, onDelete?: (point: Point) => void) => (
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-start' }}>
        <IconButton
          size="small"
          onClick={() => onEdit?.(point)}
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
          onClick={() => onDelete?.(point)}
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

