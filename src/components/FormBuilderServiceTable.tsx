'use client';

import { useState, useEffect } from 'react';
import { formBuilderService } from '@/services/form-builder';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface FormRecord {
  id: string;
  name: string;
  description: string;
  creator: string;
  createdAt: string;
  status: 'draft' | 'published' | 'archived';
  fields: number;
}

export default function FormBuilderServiceTable() {
  const [forms, setForms] = useState<FormRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingForm, setEditingForm] = useState<FormRecord | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    creator: '',
    status: 'draft' as 'draft' | 'published' | 'archived'
  });

  useEffect(() => {
    loadForms();
  }, []);

  const loadForms = async () => {
    try {
      setLoading(true);
      // Mock data since service is empty
      const mockData: FormRecord[] = [
        {
          id: '1',
          name: 'فرم ثبت نام کاربران',
          description: 'فرم جامع برای ثبت نام کاربران جدید',
          creator: 'احمد محمدی',
          createdAt: '2024-01-15',
          status: 'published',
          fields: 8
        },
        {
          id: '2',
          name: 'فرم نظرسنجی',
          description: 'فرم جمع آوری نظرات کاربران',
          creator: 'فاطمه احمدی',
          createdAt: '2024-01-14',
          status: 'draft',
          fields: 5
        },
        {
          id: '3',
          name: 'فرم تماس با ما',
          description: 'فرم ارتباط با پشتیبانی',
          creator: 'علی رضایی',
          createdAt: '2024-01-13',
          status: 'archived',
          fields: 4
        }
      ];
      setForms(mockData);
    } catch (error) {
      console.error('Error loading forms:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingForm) {
        await formBuilderService.updateForm(editingForm.id, formData);
      } else {
        await formBuilderService.createForm(formData);
      }
      await loadForms();
      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      console.error('Error saving form:', error);
    }
  };

  const handleEdit = (form: FormRecord) => {
    setEditingForm(form);
    setFormData({
      name: form.name,
      description: form.description,
      creator: form.creator,
      status: form.status
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('آیا مطمئن هستید که می‌خواهید این فرم را حذف کنید؟')) {
      try {
        await formBuilderService.deleteForm(id);
        await loadForms();
      } catch (error) {
        console.error('Error deleting form:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      creator: '',
      status: 'draft'
    });
    setEditingForm(null);
  };

  const openDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const publishedForms = forms.filter(form => form.status === 'published').length;
  const totalFields = forms.reduce((sum, form) => sum + form.fields, 0);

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
            <CardTitle className="text-sm font-medium text-gray-600">کل فرم‌ها</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {forms.length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">فرم‌های منتشر شده</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {publishedForms}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">کل فیلدها</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {totalFields}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Form Button */}
      <div className="flex justify-end">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openDialog}>افزودن فرم جدید</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingForm ? 'ویرایش فرم' : 'افزودن فرم جدید'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">نام فرم</Label>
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
                <Label htmlFor="creator">سازنده</Label>
                <Input
                  id="creator"
                  value={formData.creator}
                  onChange={(e) => setFormData({ ...formData, creator: e.target.value })}
                  required
                />
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  لغو
                </Button>
                <Button type="submit">
                  {editingForm ? 'ویرایش' : 'افزودن'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Forms Table */}
      <Card>
        <CardHeader>
          <CardTitle>فرم‌های ساخته شده</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-right p-2">شناسه</th>
                  <th className="text-right p-2">نام فرم</th>
                  <th className="text-right p-2">توضیحات</th>
                  <th className="text-right p-2">سازنده</th>
                  <th className="text-right p-2">وضعیت</th>
                  <th className="text-right p-2">فیلدها</th>
                  <th className="text-right p-2">تاریخ</th>
                  <th className="text-right p-2">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {forms.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-gray-500">
                      هیچ فرمی یافت نشد
                    </td>
                  </tr>
                ) : (
                  forms.map((form) => (
                    <tr key={form.id} className="border-b hover:bg-gray-50">
                      <td className="p-2 text-sm">
                        <span className="block max-w-[80px] truncate" title={form.id}>{form.id}</span>
                      </td>
                      <td className="p-2 text-sm font-medium">
                        <span className="block max-w-[200px] truncate" title={form.name}>{form.name}</span>
                      </td>
                      <td className="p-2 text-sm text-gray-600">
                        <span className="block max-w-[200px] truncate" title={form.description}>{form.description}</span>
                      </td>
                      <td className="p-2 text-sm">
                        <span className="block max-w-[150px] truncate" title={form.creator}>{form.creator}</span>
                      </td>
                      <td className="p-2 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          form.status === 'published' ? 'bg-green-100 text-green-800' :
                          form.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {form.status === 'published' ? 'منتشر شده' : 
                           form.status === 'draft' ? 'پیش‌نویس' : 'آرشیو شده'}
                        </span>
                      </td>
                      <td className="p-2 text-sm">{form.fields}</td>
                      <td className="p-2 text-sm">{form.createdAt}</td>
                      <td className="p-2 text-sm">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleEdit(form)}>
                            ویرایش
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDelete(form.id)}>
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


