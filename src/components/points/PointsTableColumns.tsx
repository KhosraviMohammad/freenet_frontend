import { Typography, Chip } from '@mui/material';
import { Point } from '@/interfaces/point';

export interface PointsTableColumn {
  key: string;
  label: string;
  render: (point: Point) => React.ReactNode;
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
];

