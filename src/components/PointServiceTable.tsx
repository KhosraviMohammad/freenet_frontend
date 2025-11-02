'use client';

import { useState, useEffect } from 'react';
import { pointService } from '@/services/point';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface PointRecord {
  id: string;
  userId: string;
  userName: string;
  points: number;
  reason: string;
  date: string;
  type: 'earned' | 'spent' | 'bonus' | 'penalty';
}

export default function PointServiceTable() {
  const [points, setPoints] = useState<PointRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPoint, setEditingPoint] = useState<PointRecord | null>(null);
  const [formData, setFormData] = useState({
    userId: '',
    userName: '',
    points: 0,
    reason: '',
    type: 'earned' as 'earned' | 'spent' | 'bonus' | 'penalty'
  });

  useEffect(() => {
    loadPoints();
  }, []);

  const loadPoints = async () => {
    try {
      setLoading(true);
      // Mock data since service is empty
      const mockData: PointRecord[] = [
        {
          id: '1',
          userId: 'user-1',
          userName: 'احمد محمدی',
          points: 100,
          reason: 'ثبت نام',
          date: '2024-01-15',
          type: 'bonus'
        },
        {
          id: '2',
          userId: 'user-2',
          userName: 'فاطمه احمدی',
          points: 50,
          reason: 'خرید محصول',
          date: '2024-01-14',
          type: 'earned'
        },
        {
          id: '3',
          userId: 'user-3',
          userName: 'علی رضایی',
          points: -25,
          reason: 'تخلف قوانین',
          date: '2024-01-13',
          type: 'penalty'
        }
      ];
      setPoints(mockData);
    } catch (error) {
      console.error('Error loading points:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingPoint) {
        await pointService.updatePoint(editingPoint.id, formData);
      } else {
        await pointService.createPoint(formData);
      }
      await loadPoints();
      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      console.error('Error saving point:', error);
    }
  };

  const handleEdit = (point: PointRecord) => {
    setEditingPoint(point);
    setFormData({
      userId: point.userId,
      userName: point.userName,
      points: point.points,
      reason: point.reason,
      type: point.type
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('آیا مطمئن هستید که می‌خواهید این امتیاز را حذف کنید؟')) {
      try {
        await pointService.deletePoint(id);
        await loadPoints();
      } catch (error) {
        console.error('Error deleting point:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      userId: '',
      userName: '',
      points: 0,
      reason: '',
      type: 'earned'
    });
    setEditingPoint(null);
  };

  const openDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const totalPoints = points.reduce((sum, point) => sum + point.points, 0);
  const earnedPoints = points.filter(p => p.type === 'earned' || p.type === 'bonus').reduce((sum, p) => sum + p.points, 0);
  const spentPoints = Math.abs(points.filter(p => p.type === 'spent' || p.type === 'penalty').reduce((sum, p) => sum + p.points, 0));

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
            <CardTitle className="text-sm font-medium text-gray-600">کل امتیازات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {totalPoints}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">امتیازات کسب شده</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {earnedPoints}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">امتیازات مصرف شده</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {spentPoints}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Point Button */}
      <div className="flex justify-end">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openDialog}>افزودن امتیاز جدید</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingPoint ? 'ویرایش امتیاز' : 'افزودن امتیاز جدید'}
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
                <Label htmlFor="points">امتیاز</Label>
                <Input
                  id="points"
                  type="number"
                  value={formData.points}
                  onChange={(e) => setFormData({ ...formData, points: Number(e.target.value) })}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="reason">دلیل</Label>
                <Input
                  id="reason"
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  required
                />
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  لغو
                </Button>
                <Button type="submit">
                  {editingPoint ? 'ویرایش' : 'افزودن'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Points Table */}
      <Card>
        <CardHeader>
          <CardTitle>امتیازات کاربران</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-right p-2">شناسه</th>
                  <th className="text-right p-2">کاربر</th>
                  <th className="text-right p-2">امتیاز</th>
                  <th className="text-right p-2">نوع</th>
                  <th className="text-right p-2">دلیل</th>
                  <th className="text-right p-2">تاریخ</th>
                  <th className="text-right p-2">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {points.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-gray-500">
                      هیچ امتیازی یافت نشد
                    </td>
                  </tr>
                ) : (
                  points.map((point) => (
                    <tr key={point.id} className="border-b hover:bg-gray-50">
                      <td className="p-2 text-sm">
                        <span className="block max-w-[80px] truncate" title={point.id}>{point.id}</span>
                      </td>
                      <td className="p-2 text-sm">
                        <div>
                          <div className="font-medium max-w-[150px] truncate" title={point.userName}>{point.userName}</div>
                          <div className="text-xs text-gray-500 max-w-[150px] truncate" title={point.userId}>{point.userId}</div>
                        </div>
                      </td>
                      <td className="p-2 text-sm font-medium">
                        <span className={point.points >= 0 ? 'text-green-600' : 'text-red-600'}>
                          {point.points >= 0 ? '+' : ''}{point.points}
                        </span>
                      </td>
                      <td className="p-2 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          point.type === 'earned' ? 'bg-green-100 text-green-800' :
                          point.type === 'spent' ? 'bg-red-100 text-red-800' :
                          point.type === 'bonus' ? 'bg-blue-100 text-blue-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {point.type === 'earned' ? 'کسب شده' :
                           point.type === 'spent' ? 'مصرف شده' :
                           point.type === 'bonus' ? 'پاداش' : 'جریمه'}
                        </span>
                      </td>
                      <td className="p-2 text-sm">{point.reason}</td>
                      <td className="p-2 text-sm">{point.date}</td>
                      <td className="p-2 text-sm">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleEdit(point)}>
                            ویرایش
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDelete(point.id)}>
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


