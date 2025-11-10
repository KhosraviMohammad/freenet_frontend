'use client';

import { useState } from 'react';
import { ChangePasswordRequest } from '@/interfaces';
import { userService } from '@/services/users';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';

export default function ChangePasswordForm() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<ChangePasswordRequest>({
    currentPassword: '',
    newPassword: '',
  });
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate current password
    if (!formData.currentPassword || formData.currentPassword.trim() === '') {
      toast.error('لطفاً رمز عبور فعلی را وارد کنید');
      return;
    }

    // Validate new password
    if (!formData.newPassword || formData.newPassword.trim() === '') {
      toast.error('لطفاً رمز عبور جدید را وارد کنید');
      return;
    }

    if (formData.newPassword.length < 6) {
      toast.error('رمز عبور باید حداقل 6 کاراکتر باشد');
      return;
    }

    // Validate confirm password
    if (!confirmPassword || confirmPassword.trim() === '') {
      toast.error('لطفاً تکرار رمز عبور جدید را وارد کنید');
      return;
    }
    
    if (formData.newPassword !== confirmPassword) {
      toast.error('رمز عبور جدید و تکرار آن یکسان نیستند');
      return;
    }

    try {
      setLoading(true);
      await userService.changePassword(formData);
      toast.success('رمز عبور با موفقیت تغییر کرد');
      setFormData({ currentPassword: '', newPassword: '' });
      setConfirmPassword('');
    } catch (error) {
      console.error('Error changing password:', error);
      const errorObj = error as { message?: string };
      toast.error(errorObj?.message || 'خطا در تغییر رمز عبور');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6 text-right">تغییر رمز عبور</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 text-right">رمز عبور فعلی</label>
          <Input
            type="password"
            value={formData.currentPassword}
            onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
            placeholder="رمز عبور فعلی"
            className="text-right"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 text-right">رمز عبور جدید</label>
          <Input
            type="password"
            value={formData.newPassword}
            onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
            placeholder="رمز عبور جدید"
            className="text-right"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 text-right">تکرار رمز عبور جدید</label>
          <Input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="تکرار رمز عبور جدید"
            className="text-right"
          />
        </div>

        <div className="flex justify-end">
          <Button type="submit" disabled={loading}>
            {loading ? 'در حال تغییر...' : 'تغییر رمز عبور'}
          </Button>
        </div>
      </form>
    </Card>
  );
}

