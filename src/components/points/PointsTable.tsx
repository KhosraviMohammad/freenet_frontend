'use client';

import { useState, useEffect, useCallback } from 'react';
import { Point, GetPointsRequest } from '@/interfaces/point';
import { pointService } from '@/services/point';
import { ResponsiveTable } from '@/components/ui/responsive-table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { formatPersianDate } from '@/utils/persian-date';

export default function PointsTable() {
  const [points, setPoints] = useState<Point[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<GetPointsRequest>({
    page: 1,
    limit: 10,
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [totalPages, setTotalPages] = useState(0);
  const [total, setTotal] = useState(0);

  const loadPoints = useCallback(async () => {
    try {
      setLoading(true);
      const response = await pointService.getPoints(filters);
      setPoints(response.data);
      setTotalPages(response.totalPages);
      setTotal(response.total);
    } catch (error) {
      console.error('Error loading points:', error);
      toast.error('خطا در بارگذاری امتیازات');
      setPoints([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadPoints();
  }, [loadPoints]);

  const handleSearch = () => {
    setFilters({ ...filters, search: searchTerm, page: 1 });
  };

  const handlePageChange = (newPage: number) => {
    setFilters({ ...filters, page: newPage });
  };

  const getStatusBadge = (isActive: boolean) => {
    return (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium ${
          isActive
            ? 'bg-green-100 text-green-800'
            : 'bg-gray-100 text-gray-800'
        }`}
      >
        {isActive ? 'فعال' : 'غیرفعال'}
      </span>
    );
  };

  const columns = [
    {
      key: 'title',
      label: 'عنوان',
      render: (point: Point) => (
        <div className="font-medium">{point.title}</div>
      ),
    },
    {
      key: 'value',
      label: 'مقدار',
      render: (point: Point) => (
        <span className="text-sm font-medium">
          {point.value.toLocaleString()}
        </span>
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
        <span className="text-sm">
          {point.pointType?.title || '-'}
        </span>
      ),
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      {/* Filters */}
      <div className="mb-6 space-y-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <Input
              placeholder="جستجو بر اساس عنوان..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <Button onClick={handleSearch}>جستجو</Button>
        </div>
      </div>

      {/* Table */}
      <ResponsiveTable>
        <table className="w-full min-w-[800px]">
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-4 py-3 text-right text-xs font-semibold text-gray-900 whitespace-nowrap"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-gray-500 text-sm">
                  در حال بارگذاری...
                </td>
              </tr>
            ) : points.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-gray-500 text-sm">
                  امتیازی یافت نشد
                </td>
              </tr>
            ) : (
              points.map((point) => (
                <tr key={point.id} className="hover:bg-gray-50 transition-colors">
                  {columns.map((column) => (
                    <td key={column.key} className="px-4 py-3 text-xs text-gray-900">
                      {column.render(point)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </ResponsiveTable>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex justify-center items-center gap-4">
          <Button
            variant="outline"
            onClick={() => handlePageChange(filters.page! - 1)}
            disabled={filters.page === 1}
          >
            قبلی
          </Button>
          <span className="text-sm text-gray-600">
            صفحه {filters.page} از {totalPages} (مجموع: {total})
          </span>
          <Button
            variant="outline"
            onClick={() => handlePageChange(filters.page! + 1)}
            disabled={filters.page === totalPages}
          >
            بعدی
          </Button>
        </div>
      )}
    </div>
  );
}

