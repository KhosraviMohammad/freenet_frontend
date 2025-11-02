'use client';

import { useState, useEffect } from 'react';
import { walletService } from '@/services/wallet';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface WalletRecord {
  id: string;
  userId: string;
  userName: string;
  balance: number;
  currency: 'IRR' | 'USD' | 'EUR';
  status: 'active' | 'frozen' | 'suspended';
  lastTransaction: string;
  createdAt: string;
}

export default function WalletServiceTable() {
  const [wallets, setWallets] = useState<WalletRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingWallet, setEditingWallet] = useState<WalletRecord | null>(null);
  const [formData, setFormData] = useState({
    userId: '',
    userName: '',
    balance: 0,
    currency: 'IRR' as 'IRR' | 'USD' | 'EUR',
    status: 'active' as 'active' | 'frozen' | 'suspended'
  });

  useEffect(() => {
    loadWallets();
  }, []);

  const loadWallets = async () => {
    try {
      setLoading(true);
      // Mock data since service is empty
      const mockData: WalletRecord[] = [
        {
          id: '1',
          userId: 'user-1',
          userName: 'احمد محمدی',
          balance: 2500000,
          currency: 'IRR',
          status: 'active',
          lastTransaction: '2024-01-15',
          createdAt: '2024-01-01'
        },
        {
          id: '2',
          userId: 'user-2',
          userName: 'فاطمه احمدی',
          balance: 150,
          currency: 'USD',
          status: 'active',
          lastTransaction: '2024-01-14',
          createdAt: '2024-01-02'
        },
        {
          id: '3',
          userId: 'user-3',
          userName: 'علی رضایی',
          balance: 0,
          currency: 'IRR',
          status: 'frozen',
          lastTransaction: '2024-01-13',
          createdAt: '2024-01-03'
        }
      ];
      setWallets(mockData);
    } catch (error) {
      console.error('Error loading wallets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingWallet) {
        await walletService.updateWallet(editingWallet.id, formData);
      } else {
        await walletService.createWallet(formData);
      }
      await loadWallets();
      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      console.error('Error saving wallet:', error);
    }
  };

  const handleEdit = (wallet: WalletRecord) => {
    setEditingWallet(wallet);
    setFormData({
      userId: wallet.userId,
      userName: wallet.userName,
      balance: wallet.balance,
      currency: wallet.currency,
      status: wallet.status
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('آیا مطمئن هستید که می‌خواهید این کیف پول را حذف کنید؟')) {
      try {
        await walletService.deleteWallet(id);
        await loadWallets();
      } catch (error) {
        console.error('Error deleting wallet:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      userId: '',
      userName: '',
      balance: 0,
      currency: 'IRR',
      status: 'active'
    });
    setEditingWallet(null);
  };

  const openDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  // Calculate wallet statistics
  const activeWallets = wallets.filter(w => w.status === 'active').length;
  const frozenWallets = wallets.filter(w => w.status === 'frozen').length;

  const formatCurrency = (amount: number, currency: string) => {
    if (currency === 'IRR') {
      return amount.toLocaleString() + ' تومان';
    } else if (currency === 'USD') {
      return '$' + amount.toLocaleString();
    } else {
      return '€' + amount.toLocaleString();
    }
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
            <CardTitle className="text-sm font-medium text-gray-600">کل کیف پول‌ها</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {wallets.length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">کیف پول‌های فعال</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {activeWallets}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">کیف پول‌های مسدود</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {frozenWallets}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Wallet Button */}
      <div className="flex justify-end">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openDialog}>افزودن کیف پول جدید</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingWallet ? 'ویرایش کیف پول' : 'افزودن کیف پول جدید'}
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
              
              <div>
                <Label htmlFor="currency">واحد پول</Label>
                <Select value={formData.currency} onValueChange={(value: 'IRR' | 'USD' | 'EUR') => setFormData({ ...formData, currency: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="IRR">ریال ایران</SelectItem>
                    <SelectItem value="USD">دلار آمریکا</SelectItem>
                    <SelectItem value="EUR">یورو</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="status">وضعیت</Label>
                <Select value={formData.status} onValueChange={(value: 'active' | 'frozen' | 'suspended') => setFormData({ ...formData, status: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">فعال</SelectItem>
                    <SelectItem value="frozen">مسدود</SelectItem>
                    <SelectItem value="suspended">معلق</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  لغو
                </Button>
                <Button type="submit">
                  {editingWallet ? 'ویرایش' : 'افزودن'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Wallets Table */}
      <Card>
        <CardHeader>
          <CardTitle>کیف پول‌ها</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-right p-2">شناسه</th>
                  <th className="text-right p-2">کاربر</th>
                  <th className="text-right p-2">موجودی</th>
                  <th className="text-right p-2">واحد پول</th>
                  <th className="text-right p-2">وضعیت</th>
                  <th className="text-right p-2">آخرین تراکنش</th>
                  <th className="text-right p-2">تاریخ ایجاد</th>
                  <th className="text-right p-2">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {wallets.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-gray-500">
                      هیچ کیف پولی یافت نشد
                    </td>
                  </tr>
                ) : (
                  wallets.map((wallet) => (
                    <tr key={wallet.id} className="border-b hover:bg-gray-50">
                      <td className="p-2 text-sm">
                        <span className="block max-w-[80px] truncate" title={wallet.id}>{wallet.id}</span>
                      </td>
                      <td className="p-2 text-sm">
                        <div>
                          <div className="font-medium max-w-[150px] truncate" title={wallet.userName}>{wallet.userName}</div>
                          <div className="text-xs text-gray-500 max-w-[150px] truncate" title={wallet.userId}>{wallet.userId}</div>
                        </div>
                      </td>
                      <td className="p-2 text-sm font-medium">
                        {formatCurrency(wallet.balance, wallet.currency)}
                      </td>
                      <td className="p-2 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          wallet.currency === 'IRR' ? 'bg-green-100 text-green-800' :
                          wallet.currency === 'USD' ? 'bg-blue-100 text-blue-800' :
                          'bg-purple-100 text-purple-800'
                        }`}>
                          {wallet.currency}
                        </span>
                      </td>
                      <td className="p-2 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          wallet.status === 'active' ? 'bg-green-100 text-green-800' :
                          wallet.status === 'frozen' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {wallet.status === 'active' ? 'فعال' :
                           wallet.status === 'frozen' ? 'مسدود' : 'معلق'}
                        </span>
                      </td>
                      <td className="p-2 text-sm">{wallet.lastTransaction}</td>
                      <td className="p-2 text-sm">{wallet.createdAt}</td>
                      <td className="p-2 text-sm">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleEdit(wallet)}>
                            ویرایش
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDelete(wallet.id)}>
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


