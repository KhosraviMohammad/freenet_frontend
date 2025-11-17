'use client';

import { useState, useEffect } from 'react';
import { Point, GetPointsRequest } from '@/interfaces/point';
import { useGetPointsQuery } from '@/store/api/points';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Chip,
  CircularProgress,
  Stack,
  Pagination,
} from '@mui/material';
import { Search } from '@mui/icons-material';
import { toast } from 'sonner';
import { formatPersianDate } from '@/utils/persian-date';

export default function PointsTable() {
  const [filters, setFilters] = useState<GetPointsRequest>({
    page: 1,
    limit: 10,
  });
  const [searchTerm, setSearchTerm] = useState('');

  const { data: response, isLoading: loading, error } = useGetPointsQuery(filters);

  const points = response?.data || [];
  const totalPages = response?.totalPages || 0;
  const total = response?.total || 0;

  useEffect(() => {
    if (error) {
      console.error('Error loading points:', error);
      toast.error('خطا در بارگذاری امتیازات');
    }
  }, [error]);

  const handleSearch = () => {
    setFilters({ ...filters, search: searchTerm, page: 1 });
  };

  const handlePageChange = (newPage: number) => {
    setFilters({ ...filters, page: newPage });
  };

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

  const columns = [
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

  return (
    <Card sx={{ borderRadius: 2, boxShadow: 2 }}>
      <CardContent sx={{ p: 3 }}>
        {/* Filters */}
        <Box sx={{ mb: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <TextField
              fullWidth
              placeholder="جستجو بر اساس عنوان..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              size="small"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 1,
                },
              }}
            />
            <Button
              variant="contained"
              onClick={handleSearch}
              startIcon={<Search />}
              sx={{ minWidth: 120 }}
            >
              جستجو
            </Button>
          </Stack>
        </Box>

        {/* Table */}
        <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: 'grey.50' }}>
                {columns.map((column) => (
                  <TableCell
                    key={column.key}
                    align="right"
                    sx={{
                      fontWeight: 'bold',
                      fontSize: '0.75rem',
                      color: 'text.primary',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center" sx={{ py: 8 }}>
                    <CircularProgress size={24} />
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                      در حال بارگذاری...
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : points.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center" sx={{ py: 8 }}>
                    <Typography variant="body2" color="text.secondary">
                      امتیازی یافت نشد
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                points.map((point) => (
                  <TableRow
                    key={point.id}
                    sx={{
                      '&:hover': { bgcolor: 'action.hover' },
                      transition: 'background-color 0.2s',
                    }}
                  >
                    {columns.map((column) => (
                      <TableCell
                        key={column.key}
                        align="right"
                        sx={{
                          fontSize: '0.875rem',
                          color: 'text.primary',
                        }}
                      >
                        {column.render(point)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        {totalPages > 1 && (
          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2" color="text.secondary">
              صفحه {filters.page} از {totalPages} (مجموع: {total})
            </Typography>
            <Pagination
              count={totalPages}
              page={filters.page}
              onChange={(_, page) => handlePageChange(page)}
              color="primary"
              shape="rounded"
              size="medium"
            />
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

