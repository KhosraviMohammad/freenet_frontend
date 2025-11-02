'use client';

import { useState, useEffect } from 'react';
import { AccountingRecord, CreateAccountingRequest, UpdateAccountingRequest } from '@/interfaces';
import { accountingService } from '@/services/accounting';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

export default function AccountingServiceTable() {
  const [records, setRecords] = useState<AccountingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<AccountingRecord | null>(null);
  const [formData, setFormData] = useState<CreateAccountingRequest>({
    amount: 0,
    description: '',
    date: new Date().toISOString().split('T')[0],
    type: 'income',
    category: ''
  });

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {
    try {
      setLoading(true);
      const data = await accountingService.getAccountingRecords();
      setRecords(data);
    } catch (error) {
      console.error('Error loading accounting records:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingRecord) {
        const updateData: UpdateAccountingRequest = {
          id: editingRecord.id,
          ...formData
        };
        await accountingService.updateAccountingRecord(updateData);
      } else {
        await accountingService.createAccountingRecord(formData);
      }
      await loadRecords();
      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      console.error('Error saving record:', error);
    }
  };

  const handleEdit = (record: AccountingRecord) => {
    setEditingRecord(record);
    setFormData({
      amount: record.amount,
      description: record.description,
      date: record.date,
      type: record.type,
      category: record.category
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('آیا مطمئن هستید که می‌خواهید این رکورد را حذف کنید؟')) {
      try {
        await accountingService.deleteAccountingRecord(id);
        await loadRecords();
      } catch (error) {
        console.error('Error deleting record:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      amount: 0,
      description: '',
      date: new Date().toISOString().split('T')[0],
      type: 'income',
      category: ''
    });
    setEditingRecord(null);
  };

  const openDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const totalIncome = records
    .filter(record => record.type === 'income')
    .reduce((sum, record) => sum + record.amount, 0);

  const totalExpense = records
    .filter(record => record.type === 'expense')
    .reduce((sum, record) => sum + record.amount, 0);

  const balance = totalIncome - totalExpense;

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
            <CardTitle className="text-sm font-medium text-gray-600">کل درآمد</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {totalIncome.toLocaleString()} تومان
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">کل هزینه</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {totalExpense.toLocaleString()} تومان
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">موجودی</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {balance.toLocaleString()} تومان
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Record Button */}
      <div className="flex justify-end">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openDialog}>افزودن رکورد جدید</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingRecord ? 'ویرایش رکورد حسابداری' : 'افزودن رکورد حسابداری'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="amount">مبلغ</Label>
                <Input
                  id="amount"
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="description">توضیحات</Label>
                <Input
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="date">تاریخ</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="type">نوع</Label>
                <Select value={formData.type} onValueChange={(value: 'income' | 'expense') => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="income">درآمد</SelectItem>
                    <SelectItem value="expense">هزینه</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="category">دسته‌بندی</Label>
                <Input
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                />
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  لغو
                </Button>
                <Button type="submit">
                  {editingRecord ? 'ویرایش' : 'افزودن'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Records Table */}
      <Card>
        <CardHeader>
          <CardTitle>رکوردهای حسابداری</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-right p-2">شناسه</th>
                  <th className="text-right p-2">توضیحات</th>
                  <th className="text-right p-2">مبلغ</th>
                  <th className="text-right p-2">نوع</th>
                  <th className="text-right p-2">دسته‌بندی</th>
                  <th className="text-right p-2">تاریخ</th>
                  <th className="text-right p-2">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {records.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-gray-500">
                      هیچ رکوردی یافت نشد
                    </td>
                  </tr>
                ) : (
                  records.map((record) => (
                    <tr key={record.id} className="border-b hover:bg-gray-50">
                      <td className="p-2 text-sm">
                        <span className="block max-w-[80px] truncate" title={record.id}>{record.id}</span>
                      </td>
                      <td className="p-2 text-sm">
                        <span className="block max-w-[250px] truncate" title={record.description}>{record.description}</span>
                      </td>
                      <td className="p-2 text-sm font-medium">
                        {record.amount.toLocaleString()} تومان
                      </td>
                      <td className="p-2 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          record.type === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {record.type === 'income' ? 'درآمد' : 'هزینه'}
                        </span>
                      </td>
                      <td className="p-2 text-sm">{record.category}</td>
                      <td className="p-2 text-sm">{record.date}</td>
                      <td className="p-2 text-sm">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleEdit(record)}>
                            ویرایش
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDelete(record.id)}>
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


