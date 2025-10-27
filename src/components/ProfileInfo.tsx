'use client';

import { useState } from 'react';
import { UserProfile, UpdateUserProfileRequest } from '@/interfaces';
import { userService } from '@/services/users';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';

interface ProfileInfoProps {
  profile: UserProfile;
  onProfileUpdated: () => void;
}

export default function ProfileInfo({ profile, onProfileUpdated }: ProfileInfoProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<UpdateUserProfileRequest>({
    first_name: profile.first_name,
    last_name: profile.last_name,
    email: profile.email,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      await userService.updateMyProfile(formData);
      toast.success('پروفایل با موفقیت بروزرسانی شد');
      setIsEditing(false);
      onProfileUpdated();
    } catch (error) {
      console.error('Error updating profile:', error);
      const errorObj = error as { message?: string };
      toast.error(errorObj?.message || 'خطا در بروزرسانی پروفایل');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      first_name: profile.first_name,
      last_name: profile.last_name,
      email: profile.email,
    });
    setIsEditing(false);
  };

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">اطلاعات پروفایل</h2>
        {!isEditing && (
          <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
            ویرایش
          </Button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 text-right">نام</label>
            <Input
              value={formData.first_name}
              onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
              placeholder="نام"
              className="text-right"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 text-right">نام خانوادگی</label>
            <Input
              value={formData.last_name}
              onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
              placeholder="نام خانوادگی"
              className="text-right"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 text-right">ایمیل</label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="ایمیل"
              className="text-right"
            />
          </div>

          <div className="flex gap-2 justify-end">
            <Button type="button" onClick={handleCancel} variant="outline" disabled={loading}>
              انصراف
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'در حال ذخیره...' : 'ذخیره'}
            </Button>
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1 text-right">نام کاربری</label>
            <p className="text-gray-800 text-right">{profile.username}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1 text-right">نام</label>
            <p className="text-gray-800 text-right">{profile.first_name || '-'}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1 text-right">نام خانوادگی</label>
            <p className="text-gray-800 text-right">{profile.last_name || '-'}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1 text-right">ایمیل</label>
            <p className="text-gray-800 text-right">{profile.email || '-'}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1 text-right">موبایل</label>
            <p className="text-gray-800 text-right">{profile.mobile}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1 text-right">وضعیت</label>
            <span className={`inline-block px-3 py-1 rounded-full text-sm ${
              profile.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
              profile.status === 'INACTIVE' ? 'bg-gray-100 text-gray-800' :
              'bg-red-100 text-red-800'
            }`}>
              {profile.status === 'ACTIVE' ? 'فعال' : 
               profile.status === 'INACTIVE' ? 'غیرفعال' : 'معلق'}
            </span>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1 text-right">تاریخ ایجاد</label>
            <p className="text-gray-800 text-right">{new Date(profile.created_at).toLocaleDateString('fa-IR')}</p>
          </div>
        </div>
      )}
    </Card>
  );
}

