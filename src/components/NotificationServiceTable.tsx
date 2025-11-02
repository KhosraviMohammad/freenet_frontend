'use client';

import { useState, useEffect } from 'react';
import { notificationService } from '@/services/notification';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

interface NotificationRecord {
  id: string;
  title: string;
  message: string;
  channel: 'email' | 'sms' | 'push' | 'in-app';
  status: 'draft' | 'sent' | 'scheduled' | 'failed';
  createdAt: string;
  sentAt?: string;
  recipientCount: number;
}

export default function NotificationServiceTable() {
  const [notifications, setNotifications] = useState<NotificationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingNotification, setEditingNotification] = useState<NotificationRecord | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    channel: 'email' as 'email' | 'sms' | 'push' | 'in-app',
    status: 'draft' as 'draft' | 'sent' | 'scheduled' | 'failed'
  });

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      // Mock data since service is empty
      const mockData: NotificationRecord[] = [
        {
          id: '1',
          title: 'خوش آمدید',
          message: 'به پلتفرم ما خوش آمدید',
          channel: 'email',
          status: 'sent',
          createdAt: '2024-01-15',
          sentAt: '2024-01-15',
          recipientCount: 150
        },
        {
          id: '2',
          title: 'به‌روزرسانی سیستم',
          message: 'سیستم در حال به‌روزرسانی است',
          channel: 'push',
          status: 'scheduled',
          createdAt: '2024-01-14',
          recipientCount: 500
        },
        {
          id: '3',
          title: 'تایید حساب',
          message: 'لطفا حساب خود را تایید کنید',
          channel: 'sms',
          status: 'failed',
          createdAt: '2024-01-13',
          recipientCount: 75
        }
      ];
      setNotifications(mockData);
    } catch (error) {
      console.error('Error loading notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingNotification) {
        await notificationService.updateNotification(editingNotification.id, formData);
      } else {
        await notificationService.createNotification(formData);
      }
      await loadNotifications();
      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      console.error('Error saving notification:', error);
    }
  };

  const handleEdit = (notification: NotificationRecord) => {
    setEditingNotification(notification);
    setFormData({
      title: notification.title,
      message: notification.message,
      channel: notification.channel,
      status: notification.status
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('آیا مطمئن هستید که می‌خواهید این اعلان را حذف کنید؟')) {
      try {
        await notificationService.deleteNotification(id);
        await loadNotifications();
      } catch (error) {
        console.error('Error deleting notification:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      message: '',
      channel: 'email',
      status: 'draft'
    });
    setEditingNotification(null);
  };

  const openDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const sentNotifications = notifications.filter(n => n.status === 'sent').length;
  const totalRecipients = notifications.reduce((sum, n) => sum + n.recipientCount, 0);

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
            <CardTitle className="text-sm font-medium text-gray-600">کل اعلان‌ها</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {notifications.length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">ارسال شده</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {sentNotifications}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">کل گیرندگان</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {totalRecipients}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Notification Button */}
      <div className="flex justify-end">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openDialog}>افزودن اعلان جدید</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingNotification ? 'ویرایش اعلان' : 'افزودن اعلان جدید'}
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
                <Label htmlFor="message">پیام</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="channel">کانال</Label>
                <Select value={formData.channel} onValueChange={(value: 'email' | 'sms' | 'push' | 'in-app') => setFormData({ ...formData, channel: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">ایمیل</SelectItem>
                    <SelectItem value="sms">پیامک</SelectItem>
                    <SelectItem value="push">اعلان فوری</SelectItem>
                    <SelectItem value="in-app">درون برنامه</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  لغو
                </Button>
                <Button type="submit">
                  {editingNotification ? 'ویرایش' : 'افزودن'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Notifications Table */}
      <Card>
        <CardHeader>
          <CardTitle>اعلان‌ها</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-right p-2">شناسه</th>
                  <th className="text-right p-2">عنوان</th>
                  <th className="text-right p-2">کانال</th>
                  <th className="text-right p-2">وضعیت</th>
                  <th className="text-right p-2">گیرندگان</th>
                  <th className="text-right p-2">زمان</th>
                  <th className="text-right p-2">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {notifications.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-gray-500">
                      هیچ اعلانی یافت نشد
                    </td>
                  </tr>
                ) : (
                  notifications.map((notification) => (
                    <tr key={notification.id} className="border-b hover:bg-gray-50">
                      <td className="p-2 text-sm">
                        <span className="block max-w-[80px] truncate" title={notification.id}>{notification.id}</span>
                      </td>
                      <td className="p-2 text-sm font-medium">
                        <span className="block max-w-[200px] truncate" title={notification.title}>{notification.title}</span>
                      </td>
                      <td className="p-2 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          notification.channel === 'email' ? 'bg-blue-100 text-blue-800' :
                          notification.channel === 'sms' ? 'bg-green-100 text-green-800' :
                          notification.channel === 'push' ? 'bg-purple-100 text-purple-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {notification.channel === 'email' ? 'ایمیل' :
                           notification.channel === 'sms' ? 'پیامک' :
                           notification.channel === 'push' ? 'اعلان فوری' : 'درون برنامه'}
                        </span>
                      </td>
                      <td className="p-2 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          notification.status === 'sent' ? 'bg-green-100 text-green-800' :
                          notification.status === 'scheduled' ? 'bg-yellow-100 text-yellow-800' :
                          notification.status === 'failed' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {notification.status === 'sent' ? 'ارسال شده' :
                           notification.status === 'scheduled' ? 'زمان‌بندی شده' :
                           notification.status === 'failed' ? 'ناموفق' : 'پیش‌نویس'}
                        </span>
                      </td>
                      <td className="p-2 text-sm">{notification.recipientCount}</td>
                      <td className="p-2 text-sm">
                        <div>
                          <div>{notification.createdAt}</div>
                          {notification.sentAt && (
                            <div className="text-xs text-gray-500">ارسال: {notification.sentAt}</div>
                          )}
                        </div>
                      </td>
                      <td className="p-2 text-sm">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleEdit(notification)}>
                            ویرایش
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDelete(notification.id)}>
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


