'use client';

import { useState, useEffect } from 'react';
import { reportService } from '@/services/report';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

interface ReportRecord {
  id: string;
  title: string;
  description: string;
  creator: string;
  createdAt: string;
  type: 'financial' | 'user' | 'system' | 'analytics';
  status: 'draft' | 'generated' | 'published';
  fileSize?: number;
}

export default function ReportServiceTable() {
  const [reports, setReports] = useState<ReportRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingReport, setEditingReport] = useState<ReportRecord | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    creator: '',
    type: 'financial' as 'financial' | 'user' | 'system' | 'analytics',
    status: 'draft' as 'draft' | 'generated' | 'published'
  });

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      setLoading(true);
      // Mock data since service is empty
      const mockData: ReportRecord[] = [
        {
          id: '1',
          title: 'گزارش مالی ماهانه',
          description: 'گزارش کامل درآمد و هزینه‌های ماهانه',
          creator: 'احمد محمدی',
          createdAt: '2024-01-15',
          type: 'financial',
          status: 'published',
          fileSize: 2048576
        },
        {
          id: '2',
          title: 'گزارش کاربران فعال',
          description: 'آمار کاربران فعال در ماه گذشته',
          creator: 'فاطمه احمدی',
          createdAt: '2024-01-14',
          type: 'user',
          status: 'generated',
          fileSize: 1024000
        },
        {
          id: '3',
          title: 'گزارش عملکرد سیستم',
          description: 'آمار عملکرد و خطاهای سیستم',
          creator: 'علی رضایی',
          createdAt: '2024-01-13',
          type: 'system',
          status: 'draft'
        }
      ];
      setReports(mockData);
    } catch (error) {
      console.error('Error loading reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingReport) {
        await reportService.updateReport(editingReport.id, formData);
      } else {
        await reportService.createReport(formData);
      }
      await loadReports();
      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      console.error('Error saving report:', error);
    }
  };

  const handleEdit = (report: ReportRecord) => {
    setEditingReport(report);
    setFormData({
      title: report.title,
      description: report.description,
      creator: report.creator,
      type: report.type,
      status: report.status
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('آیا مطمئن هستید که می‌خواهید این گزارش را حذف کنید؟')) {
      try {
        await reportService.deleteReport(id);
        await loadReports();
      } catch (error) {
        console.error('Error deleting report:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      creator: '',
      type: 'financial',
      status: 'draft'
    });
    setEditingReport(null);
  };

  const openDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const publishedReports = reports.filter(r => r.status === 'published').length;
  const totalFileSize = reports.reduce((sum, r) => sum + (r.fileSize || 0), 0);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8">
        <div className="text-center text-gray-500">در حال بارگذاری...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">کل گزارش‌ها</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {reports.length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">گزارش‌های منتشر شده</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {publishedReports}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">حجم کل فایل‌ها</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {formatFileSize(totalFileSize)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Report Button */}
      <div className="flex justify-end">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openDialog}>افزودن گزارش جدید</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingReport ? 'ویرایش گزارش' : 'افزودن گزارش جدید'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="title">عنوان گزارش</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="description">توضیحات</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="creator">سازنده</Label>
                <Input
                  id="creator"
                  value={formData.creator}
                  onChange={(e) => setFormData({ ...formData, creator: e.target.value })}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="type">نوع گزارش</Label>
                <Select value={formData.type} onValueChange={(value: 'financial' | 'user' | 'system' | 'analytics') => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="financial">مالی</SelectItem>
                    <SelectItem value="user">کاربر</SelectItem>
                    <SelectItem value="system">سیستم</SelectItem>
                    <SelectItem value="analytics">تحلیلی</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  لغو
                </Button>
                <Button type="submit">
                  {editingReport ? 'ویرایش' : 'افزودن'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Reports Table */}
      <Card>
        <CardHeader>
          <CardTitle>گزارش‌ها</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-right p-2">شناسه</th>
                  <th className="text-right p-2">عنوان گزارش</th>
                  <th className="text-right p-2">نوع</th>
                  <th className="text-right p-2">وضعیت</th>
                  <th className="text-right p-2">سازنده</th>
                  <th className="text-right p-2">حجم فایل</th>
                  <th className="text-right p-2">تاریخ</th>
                  <th className="text-right p-2">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {reports.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-gray-500">
                      هیچ گزارشی یافت نشد
                    </td>
                  </tr>
                ) : (
                  reports.map((report) => (
                    <tr key={report.id} className="border-b hover:bg-gray-50">
                      <td className="p-2 text-sm">
                        <span className="block max-w-[80px] truncate" title={report.id}>{report.id}</span>
                      </td>
                      <td className="p-2 text-sm">
                        <div>
                          <div className="font-medium max-w-[200px] truncate" title={report.title}>{report.title}</div>
                          <div className="text-xs text-gray-500 max-w-[200px] truncate" title={report.description}>{report.description}</div>
                        </div>
                      </td>
                      <td className="p-2 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          report.type === 'financial' ? 'bg-green-100 text-green-800' :
                          report.type === 'user' ? 'bg-blue-100 text-blue-800' :
                          report.type === 'system' ? 'bg-purple-100 text-purple-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {report.type === 'financial' ? 'مالی' :
                           report.type === 'user' ? 'کاربر' :
                           report.type === 'system' ? 'سیستم' : 'تحلیلی'}
                        </span>
                      </td>
                      <td className="p-2 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          report.status === 'published' ? 'bg-green-100 text-green-800' :
                          report.status === 'generated' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {report.status === 'published' ? 'منتشر شده' :
                           report.status === 'generated' ? 'تولید شده' : 'پیش‌نویس'}
                        </span>
                      </td>
                      <td className="p-2 text-sm">{report.creator}</td>
                      <td className="p-2 text-sm">
                        {report.fileSize ? formatFileSize(report.fileSize) : '-'}
                      </td>
                      <td className="p-2 text-sm">{report.createdAt}</td>
                      <td className="p-2 text-sm">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleEdit(report)}>
                            ویرایش
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDelete(report.id)}>
                            حذف
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


