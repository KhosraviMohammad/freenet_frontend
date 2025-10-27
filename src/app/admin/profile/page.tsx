'use client';

import { useState, useEffect, useCallback } from 'react';
import { userService } from '@/services/users';
import { UserProfile } from '@/interfaces';
import ProfileInfo from '@/components/ProfileInfo';
import ChangePasswordForm from '@/components/ChangePasswordForm';
import ChangeMobileForm from '@/components/ChangeMobileForm';
import DeleteAccountButton from '@/components/DeleteAccountButton';
import { useRouter } from 'next/navigation';

export default function AdminProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await userService.getMyProfile();
      setProfile(data);
    } catch (err) {
      console.error('Error loading profile:', err);
      setError('خطا در بارگذاری پروفایل');
      // If unauthorized, redirect to login
      if (err && typeof err === 'object' && 'statusCode' in err && err.statusCode === 401) {
        router.push('/login');
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  if (loading) {
    return (
      <div className="text-center">
        <div className="text-gray-700 text-xl">در حال بارگذاری...</div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="text-center">
        <div className="text-red-600 text-xl">{error || 'پروفایل یافت نشد'}</div>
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

