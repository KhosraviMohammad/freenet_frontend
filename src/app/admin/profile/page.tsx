'use client';

import { useState, useEffect, useCallback } from 'react';
import { userService } from '@/services/users';
import { UserProfile } from '@/interfaces';
import ProfileInfo from '@/components/ProfileInfo';
import ChangePasswordForm from '@/components/ChangePasswordForm';
import ChangeMobileForm from '@/components/ChangeMobileForm';
import DeleteAccountButton from '@/components/DeleteAccountButton';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function AdminProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const loadProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Validate that we have necessary data before making the request
      if (typeof window === 'undefined') {
        setError('در حال بارگذاری...');
        return;
      }

      const data = await userService.getMyProfile();
      
      // Validate response data
      if (!data || typeof data !== 'object') {
        throw new Error('داده‌های دریافتی نامعتبر است');
      }

      // Ensure required fields exist
      if (!data.id && !data.email && !data.mobile) {
        throw new Error('اطلاعات پروفایل ناقص است');
      }

      setProfile(data);
      setRetryCount(0); // Reset retry count on success
    } catch (err) {
      console.error('Error loading profile:', err);
      
      // Handle different error types
      let errorMessage = 'خطا در بارگذاری پروفایل';
      
      if (err && typeof err === 'object') {
        // Network errors
        if ('message' in err) {
          const message = err.message as string;
          if (message.includes('fetch') || message.includes('network') || message.includes('Failed to fetch')) {
            errorMessage = 'خطا در اتصال به سرور. لطفاً اتصال اینترنت خود را بررسی کنید.';
          } else if (message) {
            errorMessage = message;
          }
        }
        
        // HTTP status codes
        if ('statusCode' in err) {
          const statusCode = err.statusCode as number;
          if (statusCode === 0) {
            // Network error
            errorMessage = 'خطا در اتصال به سرور. لطفاً اتصال اینترنت خود را بررسی کنید.';
          } else if (statusCode === 401) {
            // Unauthorized - redirect to login
            router.push('/login');
            return;
          } else if (statusCode === 403) {
            errorMessage = 'شما دسترسی لازم برای مشاهده این صفحه را ندارید';
          } else if (statusCode === 404) {
            errorMessage = 'پروفایل یافت نشد';
          } else if (statusCode >= 500) {
            errorMessage = 'خطای سرور. لطفاً بعداً تلاش کنید.';
          }
        }
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleRetry = () => {
    if (retryCount < 3) {
      setRetryCount(prev => prev + 1);
      loadProfile();
    } else {
      setError('تعداد تلاش‌ها بیش از حد مجاز است. لطفاً صفحه را رفرش کنید.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Card className="p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <div className="text-gray-700 text-xl">در حال بارگذاری پروفایل...</div>
          <p className="text-gray-500 text-sm mt-2">لطفاً صبر کنید</p>
        </Card>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Card className="p-8 text-center max-w-md">
          <div className="text-red-600 text-xl mb-4">{error || 'پروفایل یافت نشد'}</div>
          <div className="space-y-3">
            <Button 
              onClick={handleRetry} 
              disabled={retryCount >= 3}
              className="w-full"
            >
              {retryCount >= 3 ? 'تلاش مجدد غیرفعال' : 'تلاش مجدد'}
            </Button>
            <Button 
              onClick={() => window.location.reload()} 
              variant="outline"
              className="w-full"
            >
              رفرش صفحه
            </Button>
            <Button 
              onClick={() => router.push('/admin/dashboard')} 
              variant="ghost"
              className="w-full"
            >
              بازگشت به داشبورد
            </Button>
          </div>
          {retryCount > 0 && retryCount < 3 && (
            <p className="text-sm text-gray-500 mt-4">
              تلاش {retryCount} از 3
            </p>
          )}
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">پروفایل من</h1>
        <p className="text-gray-600">مدیریت اطلاعات کاربری و تنظیمات حساب</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Information */}
        <ProfileInfo profile={profile} onProfileUpdated={loadProfile} />
        
        {/* Change Password */}
        <ChangePasswordForm />
        
        {/* Change Mobile */}
        <ChangeMobileForm currentMobile={profile.mobile} onMobileChanged={loadProfile} />
        
        {/* Delete Account */}
        <DeleteAccountButton />
      </div>
    </div>
  );
}

