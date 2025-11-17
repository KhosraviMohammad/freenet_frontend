'use client';

import { useState, useEffect } from 'react';
import { GetPointsRequest, Point } from '@/interfaces/point';
import { useGetPointsQuery, useDeletePointMutation } from '@/store/api/points';
import { useAppDispatch } from '@/store/hooks';
import { openEditPointDialog, openConfirmationDialog, openCreatePointDialog } from '@/store/actions';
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
  CircularProgress,
  Stack,
  Pagination,
} from '@mui/material';
import { Search } from '@mui/icons-material';
import { toast } from 'sonner';
import { pointsTableColumns } from './PointsTableColumns';
import EditPointDialog from './EditPointDialog';
import CreatePointDialog from './CreatePointDialog';
import ConfirmationDialog from '@/components/global/ConfirmationDialog';

export default function PointsTable() {
  const dispatch = useAppDispatch();
  const [filters, setFilters] = useState<GetPointsRequest>({
    page: 1,
    limit: 15,
  });
  const [searchTerm, setSearchTerm] = useState('');

  const { data: response, isLoading: loading, error } = useGetPointsQuery(filters);
  const [deletePoint] = useDeletePointMutation();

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

  const handleEdit = (point: Point) => {
    dispatch(openEditPointDialog(point.id));
  };

  const handleDelete = (point: Point) => {
    dispatch(
      openConfirmationDialog(
        'حذف امتیاز',
        `آیا از حذف امتیاز "${point.title}" اطمینان دارید؟`,
        async () => {
          try {
            await deletePoint(point.id).unwrap();
            toast.success('امتیاز با موفقیت حذف شد');
          } catch (error) {
            console.error('Error deleting point:', error);
            toast.error('خطا در حذف امتیاز');
          }
        }
      )
    );
  };

  return (
    <Card sx={{ borderRadius: 2, boxShadow: 2 }}>
      <CardContent sx={{ p: 3 }}>
        {/* Header with Add Button */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Button
            variant="contained"
            onClick={() => dispatch(openCreatePointDialog())}
            sx={{
              bgcolor: '#dc2626',
              '&:hover': {
                bgcolor: '#b91c1c',
              },
            }}
          >
            افزودن امتیاز
          </Button>
        </Box>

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
                {pointsTableColumns.map((column) => (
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
                  <TableCell colSpan={pointsTableColumns.length} align="center" sx={{ py: 8 }}>
                    <CircularProgress size={24} />
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                      در حال بارگذاری...
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : points.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={pointsTableColumns.length} align="center" sx={{ py: 8 }}>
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
                    {pointsTableColumns.map((column) => (
                      <TableCell
                        key={column.key}
                        align="right"
                        sx={{
                          fontSize: '0.875rem',
                          color: 'text.primary',
                        }}
                      >
                        {column.render(point, handleEdit, handleDelete)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        {totalPages > 0 && (
          <Box sx={{ mt: 3, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2" color="text.secondary">
              صفحه {filters.page} از {totalPages} (مجموع: {total.toLocaleString()} مورد)
            </Typography>
            <Pagination
              count={totalPages}
              page={filters.page}
              onChange={(_, page) => handlePageChange(page)}
              color="primary"
              shape="rounded"
              size="medium"
              sx={{
                '& .MuiPaginationItem-root': {
                  '&.Mui-selected': {
                    bgcolor: '#dc2626',
                    color: 'white',
                    '&:hover': {
                      bgcolor: '#b91c1c',
                    },
                  },
                },
              }}
            />
          </Box>
        )}
      </CardContent>
      
      <EditPointDialog />
      <CreatePointDialog />
      <ConfirmationDialog />
    </Card>
  );
}

