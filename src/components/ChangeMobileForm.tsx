'use client';

import { useState } from 'react';
import { ChangeMobileRequest } from '@/interfaces';
import { userService } from '@/services/users';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';

interface ChangeMobileFormProps {
  currentMobile: string;
  onMobileChanged: () => void;
}

export default function ChangeMobileForm({ currentMobile, onMobileChanged }: ChangeMobileFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<ChangeMobileRequest>({
    newMobile: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate mobile number is provided
    if (!formData.newMobile || formData.newMobile.trim() === '') {
      toast.error('لطفاً شماره موبایل جدید را وارد کنید');
      return;
    }

    // Validate Iranian mobile number format
    const mobileRegex = /^09\d{9}$/;
    if (!mobileRegex.test(formData.newMobile)) {
      toast.error('فرمت شماره موبایل صحیح نمی‌باشد. لطفاً شماره موبایل را به صورت صحیح وارد کنید (مثال: 09123456789)');
      return;
    }

    if (formData.newMobile === currentMobile) {
      toast.error('شماره موبایل جدید با شماره فعلی یکسان است');
      return;
    }

    try {
      setLoading(true);
      await userService.changeMobile(formData);
      toast.success('شماره موبایل با موفقیت بروزرسانی شد');
      setFormData({ newMobile: '' });
      onMobileChanged();
    } catch (error) {
      console.error('Error changing mobile:', error);
      const errorObj = error as { statusCode?: number; message?: string };
      if (errorObj?.statusCode === 409) {
        toast.error('این شماره موبایل قبلاً استفاده شده است');
      } else {
        toast.error(errorObj?.message || 'خطا در تغییر شماره موبایل');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6 text-right">تغییر شماره موبایل</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 text-right">شماره موبایل فعلی</label>
          <p className="text-gray-800 text-right bg-gray-100 p-3 rounded-md">{currentMobile}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 text-right">شماره موبایل جدید</label>
          <Input
            type="tel"
            value={formData.newMobile}
            onChange={(e) => setFormData({ newMobile: e.target.value })}
            placeholder="09123456789"
            pattern="09\d{9}"
            maxLength={11}
            className="text-right"
            dir="ltr"
          />
          <p className="text-xs text-gray-500 mt-1 text-right">فرمت: 09123456789</p>
        </div>

        <div className="flex justify-end">
          <Button type="submit" disabled={loading}>
            {loading ? 'در حال تغییر...' : 'تغییر شماره موبایل'}
          </Button>
        </div>
      </form>
    </Card>
  );
}

