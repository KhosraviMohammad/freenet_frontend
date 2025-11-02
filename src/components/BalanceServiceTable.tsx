'use client';

import { useState, useEffect } from 'react';
import { balanceService } from '@/services/balance';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface BalanceRecord {
  id: string;
  userId: string;
  userName: string;
  balance: number;
  lastUpdated: string;
  status: 'active' | 'frozen' | 'suspended';
}

export default function BalanceServiceTable() {
  const [balances, setBalances] = useState<BalanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBalance, setEditingBalance] = useState<BalanceRecord | null>(null);
  const [formData, setFormData] = useState({
    userId: '',
    userName: '',
    balance: 0,
    status: 'active' as 'active' | 'frozen' | 'suspended'
  });

  useEffect(() => {
    loadBalances();
  }, []);

  const loadBalances = async () => {
    try {
      setLoading(true);
      // Mock data since service is empty
      const mockData: BalanceRecord[] = [
        {
          id: '1',
          userId: 'user-1',
          userName: 'احمد محمدی',
          balance: 1500000,
          lastUpdated: '2024-01-15',
          status: 'active'
        },
        {
          id: '2',
          userId: 'user-2',
          userName: 'فاطمه احمدی',
          balance: 750000,
          lastUpdated: '2024-01-14',
          status: 'active'
        },
        {
          id: '3',
          userId: 'user-3',
          userName: 'علی رضایی',
          balance: 0,
          lastUpdated: '2024-01-13',
          status: 'frozen'
        }
      ];
      setBalances(mockData);
    } catch (error) {
      console.error('Error loading balances:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingBalance) {
        // Update logic would go here
        await balanceService.updateBalance(editingBalance.id, formData);
      } else {
        // Create logic would go here
        await balanceService.createBalance(formData);
      }
      await loadBalances();
      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      console.error('Error saving balance:', error);
    }
  };

  const handleEdit = (balance: BalanceRecord) => {
    setEditingBalance(balance);
    setFormData({
      userId: balance.userId,
      userName: balance.userName,
      balance: balance.balance,
      status: balance.status
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('آیا مطمئن هستید که می‌خواهید این موجودی را حذف کنید؟')) {
      try {
        await balanceService.deleteBalance(id);
        await loadBalances();
      } catch (error) {
        console.error('Error deleting balance:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      userId: '',
      userName: '',
      balance: 0,
      status: 'active'
    });
    setEditingBalance(null);
  };

  const openDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const totalBalance = balances.reduce((sum, balance) => sum + balance.balance, 0);
  const activeBalances = balances.filter(balance => balance.status === 'active').length;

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
            <CardTitle className="text-sm font-medium text-gray-600">کل موجودی</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {totalBalance.toLocaleString()} تومان
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">تعداد حساب‌های فعال</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {activeBalances}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">متوسط موجودی</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {balances.length > 0 ? Math.round(totalBalance / balances.length).toLocaleString() : 0} تومان
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Balance Button */}
      <div className="flex justify-end">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openDialog}>افزودن موجودی جدید</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingBalance ? 'ویرایش موجودی' : 'افزودن موجودی جدید'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="userId">شناسه کاربر</Label>
                <Input
                  id="userId"
                  value={formData.userId}
                  onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="userName">نام کاربر</Label>
                <Input
                  id="userName"
                  value={formData.userName}
                  onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="balance">موجودی</Label>
                <Input
                  id="balance"
                  type="number"
                  value={formData.balance}
                  onChange={(e) => setFormData({ ...formData, balance: Number(e.target.value) })}
                  required
                />
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  لغو
                </Button>
                <Button type="submit">
                  {editingBalance ? 'ویرایش' : 'افزودن'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Balances Table */}
      <Card>
        <CardHeader>
          <CardTitle>موجودی کاربران</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-right p-2">شناسه</th>
                  <th className="text-right p-2">کاربر</th>
                  <th className="text-right p-2">موجودی</th>
                  <th className="text-right p-2">وضعیت</th>
                  <th className="text-right p-2">آخرین تغییر</th>
                  <th className="text-right p-2">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {balances.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-gray-500">
                      هیچ موجودی یافت نشد
                    </td>
                  </tr>
                ) : (
                  balances.map((balance) => (
                    <tr key={balance.id} className="border-b hover:bg-gray-50">
                      <td className="p-2 text-sm">
                        <span className="block max-w-[80px] truncate" title={balance.id}>{balance.id}</span>
                      </td>
                      <td className="p-2 text-sm">
                        <div>
                          <div className="font-medium max-w-[150px] truncate" title={balance.userName}>{balance.userName}</div>
                          <div className="text-xs text-gray-500 max-w-[150px] truncate" title={balance.userId}>{balance.userId}</div>
                        </div>
                      </td>
                      <td className="p-2 text-sm font-medium">
                        {balance.balance.toLocaleString()} تومان
                      </td>
                      <td className="p-2 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          balance.status === 'active' ? 'bg-green-100 text-green-800' :
                          balance.status === 'frozen' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {balance.status === 'active' ? 'فعال' : 
                           balance.status === 'frozen' ? 'مسدود' : 'معلق'}
                        </span>
                      </td>
                      <td className="p-2 text-sm">{balance.lastUpdated}</td>
                      <td className="p-2 text-sm">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleEdit(balance)}>
                            ویرایش
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDelete(balance.id)}>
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


