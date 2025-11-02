'use client';

import { useState, useEffect } from 'react';
import { processService } from '@/services/process';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

interface ProcessRecord {
  id: string;
  name: string;
  description: string;
  owner: string;
  status: 'active' | 'inactive' | 'pending' | 'completed';
  createdAt: string;
  steps: number;
}

export default function ProcessServiceTable() {
  const [processes, setProcesses] = useState<ProcessRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProcess, setEditingProcess] = useState<ProcessRecord | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    owner: '',
    status: 'active' as 'active' | 'inactive' | 'pending' | 'completed'
  });

  useEffect(() => {
    loadProcesses();
  }, []);

  const loadProcesses = async () => {
    try {
      setLoading(true);
      // Mock data since service is empty
      const mockData: ProcessRecord[] = [
        {
          id: '1',
          name: 'فرایند ثبت نام کاربر',
          description: 'فرایند کامل ثبت نام کاربران جدید',
          owner: 'احمد محمدی',
          status: 'active',
          createdAt: '2024-01-15',
          steps: 5
        },
        {
          id: '2',
          name: 'فرایند تایید محصول',
          description: 'فرایند بررسی و تایید محصولات',
          owner: 'فاطمه احمدی',
          status: 'pending',
          createdAt: '2024-01-14',
          steps: 3
        },
        {
          id: '3',
          name: 'فرایند پردازش سفارش',
          description: 'فرایند کامل پردازش سفارشات',
          owner: 'علی رضایی',
          status: 'completed',
          createdAt: '2024-01-13',
          steps: 7
        }
      ];
      setProcesses(mockData);
    } catch (error) {
      console.error('Error loading processes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProcess) {
        await processService.updateProcess(editingProcess.id, formData);
      } else {
        await processService.createProcess(formData);
      }
      await loadProcesses();
      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      console.error('Error saving process:', error);
    }
  };

  const handleEdit = (process: ProcessRecord) => {
    setEditingProcess(process);
    setFormData({
      name: process.name,
      description: process.description,
      owner: process.owner,
      status: process.status
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('آیا مطمئن هستید که می‌خواهید این فرایند را حذف کنید؟')) {
      try {
        await processService.deleteProcess(id);
        await loadProcesses();
      } catch (error) {
        console.error('Error deleting process:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      owner: '',
      status: 'active'
    });
    setEditingProcess(null);
  };

  const openDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const activeProcesses = processes.filter(p => p.status === 'active').length;
  const totalSteps = processes.reduce((sum, p) => sum + p.steps, 0);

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
            <CardTitle className="text-sm font-medium text-gray-600">کل فرایندها</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {processes.length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">فرایندهای فعال</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {activeProcesses}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">کل مراحل</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {totalSteps}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Process Button */}
      <div className="flex justify-end">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openDialog}>افزودن فرایند جدید</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingProcess ? 'ویرایش فرایند' : 'افزودن فرایند جدید'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">نام فرایند</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                <Label htmlFor="owner">مالک</Label>
                <Input
                  id="owner"
                  value={formData.owner}
                  onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="status">وضعیت</Label>
                <Select value={formData.status} onValueChange={(value: 'active' | 'inactive' | 'pending' | 'completed') => setFormData({ ...formData, status: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">فعال</SelectItem>
                    <SelectItem value="inactive">غیرفعال</SelectItem>
                    <SelectItem value="pending">در انتظار</SelectItem>
                    <SelectItem value="completed">تکمیل شده</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  لغو
                </Button>
                <Button type="submit">
                  {editingProcess ? 'ویرایش' : 'افزودن'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Processes Table */}
      <Card>
        <CardHeader>
          <CardTitle>فرایندها</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-right p-2">شناسه</th>
                  <th className="text-right p-2">نام فرایند</th>
                  <th className="text-right p-2">مالک</th>
                  <th className="text-right p-2">وضعیت</th>
                  <th className="text-right p-2">مراحل</th>
                  <th className="text-right p-2">تاریخ</th>
                  <th className="text-right p-2">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {processes.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-gray-500">
                      هیچ فرایندی یافت نشد
                    </td>
                  </tr>
                ) : (
                  processes.map((process) => (
                    <tr key={process.id} className="border-b hover:bg-gray-50">
                      <td className="p-2 text-sm">
                        <span className="block max-w-[80px] truncate" title={process.id}>{process.id}</span>
                      </td>
                      <td className="p-2 text-sm">
                        <div>
                          <div className="font-medium max-w-[200px] truncate" title={process.name}>{process.name}</div>
                          <div className="text-xs text-gray-500 max-w-[200px] truncate" title={process.description}>{process.description}</div>
                        </div>
                      </td>
                      <td className="p-2 text-sm">
                        <span className="block max-w-[150px] truncate" title={process.owner}>{process.owner}</span>
                      </td>
                      <td className="p-2 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          process.status === 'active' ? 'bg-green-100 text-green-800' :
                          process.status === 'inactive' ? 'bg-gray-100 text-gray-800' :
                          process.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {process.status === 'active' ? 'فعال' :
                           process.status === 'inactive' ? 'غیرفعال' :
                           process.status === 'pending' ? 'در انتظار' : 'تکمیل شده'}
                        </span>
                      </td>
                      <td className="p-2 text-sm">{process.steps}</td>
                      <td className="p-2 text-sm">{process.createdAt}</td>
                      <td className="p-2 text-sm">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleEdit(process)}>
                            ویرایش
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDelete(process.id)}>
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


