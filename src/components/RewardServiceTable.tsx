'use client';

import { useState, useEffect } from 'react';
import { rewardService } from '@/services/reward';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

interface RewardRecord {
  id: string;
  title: string;
  description: string;
  type: 'points' | 'discount' | 'gift' | 'cash';
  value: number;
  status: 'active' | 'inactive' | 'expired';
  createdAt: string;
  expiryDate?: string;
}

export default function RewardServiceTable() {
  const [rewards, setRewards] = useState<RewardRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingReward, setEditingReward] = useState<RewardRecord | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'points' as 'points' | 'discount' | 'gift' | 'cash',
    value: 0,
    status: 'active' as 'active' | 'inactive' | 'expired',
    expiryDate: ''
  });

  useEffect(() => {
    loadRewards();
  }, []);

  const loadRewards = async () => {
    try {
      setLoading(true);
      // Mock data since service is empty
      const mockData: RewardRecord[] = [
        {
          id: '1',
          title: 'پاداش ثبت نام',
          description: 'پاداش ویژه برای کاربران جدید',
          type: 'points',
          value: 100,
          status: 'active',
          createdAt: '2024-01-15',
          expiryDate: '2024-12-31'
        },
        {
          id: '2',
          title: 'تخفیف 20%',
          description: 'تخفیف ویژه خرید',
          type: 'discount',
          value: 20,
          status: 'active',
          createdAt: '2024-01-14',
          expiryDate: '2024-06-30'
        },
        {
          id: '3',
          title: 'هدیه نقدی',
          description: 'پاداش نقدی برای کاربران وفادار',
          type: 'cash',
          value: 50000,
          status: 'expired',
          createdAt: '2024-01-13',
          expiryDate: '2024-01-31'
        }
      ];
      setRewards(mockData);
    } catch (error) {
      console.error('Error loading rewards:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingReward) {
        await rewardService.updateReward(editingReward.id, formData);
      } else {
        await rewardService.createReward(formData);
      }
      await loadRewards();
      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      console.error('Error saving reward:', error);
    }
  };

  const handleEdit = (reward: RewardRecord) => {
    setEditingReward(reward);
    setFormData({
      title: reward.title,
      description: reward.description,
      type: reward.type,
      value: reward.value,
      status: reward.status,
      expiryDate: reward.expiryDate || ''
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('آیا مطمئن هستید که می‌خواهید این پاداش را حذف کنید؟')) {
      try {
        await rewardService.deleteReward(id);
        await loadRewards();
      } catch (error) {
        console.error('Error deleting reward:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      type: 'points',
      value: 0,
      status: 'active',
      expiryDate: ''
    });
    setEditingReward(null);
  };

  const openDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const activeRewards = rewards.filter(r => r.status === 'active').length;
  const totalValue = rewards.reduce((sum, r) => sum + r.value, 0);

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
            <CardTitle className="text-sm font-medium text-gray-600">کل پاداش‌ها</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {rewards.length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">پاداش‌های فعال</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {activeRewards}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">کل ارزش</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {totalValue.toLocaleString()}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Reward Button */}
      <div className="flex justify-end">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openDialog}>افزودن پاداش جدید</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingReward ? 'ویرایش پاداش' : 'افزودن پاداش جدید'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="title">عنوان</Label>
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
                <Label htmlFor="type">نوع پاداش</Label>
                <Select value={formData.type} onValueChange={(value: 'points' | 'discount' | 'gift' | 'cash') => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="points">امتیاز</SelectItem>
                    <SelectItem value="discount">تخفیف</SelectItem>
                    <SelectItem value="gift">هدیه</SelectItem>
                    <SelectItem value="cash">نقدی</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="value">مقدار</Label>
                <Input
                  id="value"
                  type="number"
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: Number(e.target.value) })}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="status">وضعیت</Label>
                <Select value={formData.status} onValueChange={(value: 'active' | 'inactive' | 'expired') => setFormData({ ...formData, status: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">فعال</SelectItem>
                    <SelectItem value="inactive">غیرفعال</SelectItem>
                    <SelectItem value="expired">منقضی شده</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="expiryDate">تاریخ انقضا</Label>
                <Input
                  id="expiryDate"
                  type="date"
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                />
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  لغو
                </Button>
                <Button type="submit">
                  {editingReward ? 'ویرایش' : 'افزودن'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Rewards Table */}
      <Card>
        <CardHeader>
          <CardTitle>پاداش‌ها</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-right p-2">شناسه</th>
                  <th className="text-right p-2">عنوان</th>
                  <th className="text-right p-2">نوع</th>
                  <th className="text-right p-2">مقدار</th>
                  <th className="text-right p-2">وضعیت</th>
                  <th className="text-right p-2">تاریخ انقضا</th>
                  <th className="text-right p-2">تاریخ ایجاد</th>
                  <th className="text-right p-2">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {rewards.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-gray-500">
                      هیچ پاداشی یافت نشد
                    </td>
                  </tr>
                ) : (
                  rewards.map((reward) => (
                    <tr key={reward.id} className="border-b hover:bg-gray-50">
                      <td className="p-2 text-sm">
                        <span className="block max-w-[80px] truncate" title={reward.id}>{reward.id}</span>
                      </td>
                      <td className="p-2 text-sm">
                        <div>
                          <div className="font-medium max-w-[200px] truncate" title={reward.title}>{reward.title}</div>
                          <div className="text-xs text-gray-500 max-w-[200px] truncate" title={reward.description}>{reward.description}</div>
                        </div>
                      </td>
                      <td className="p-2 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          reward.type === 'points' ? 'bg-blue-100 text-blue-800' :
                          reward.type === 'discount' ? 'bg-green-100 text-green-800' :
                          reward.type === 'gift' ? 'bg-purple-100 text-purple-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {reward.type === 'points' ? 'امتیاز' :
                           reward.type === 'discount' ? 'تخفیف' :
                           reward.type === 'gift' ? 'هدیه' : 'نقدی'}
                        </span>
                      </td>
                      <td className="p-2 text-sm font-medium">
                        {reward.value.toLocaleString()}
                        {reward.type === 'discount' ? '%' : reward.type === 'cash' ? ' تومان' : ''}
                      </td>
                      <td className="p-2 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          reward.status === 'active' ? 'bg-green-100 text-green-800' :
                          reward.status === 'inactive' ? 'bg-gray-100 text-gray-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {reward.status === 'active' ? 'فعال' :
                           reward.status === 'inactive' ? 'غیرفعال' : 'منقضی شده'}
                        </span>
                      </td>
                      <td className="p-2 text-sm">{reward.expiryDate || '-'}</td>
                      <td className="p-2 text-sm">{reward.createdAt}</td>
                      <td className="p-2 text-sm">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleEdit(reward)}>
                            ویرایش
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDelete(reward.id)}>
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


