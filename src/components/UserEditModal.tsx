"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";
import { AdminUser, UpdateAdminUserRequest } from "@/interfaces";

interface UserEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUserUpdated: () => void;
  user: AdminUser | null;
}

export default function UserEditModal({
  isOpen,
  onClose,
  onUserUpdated,
  user
}: UserEditModalProps) {
  const [formData, setFormData] = useState<UpdateAdminUserRequest>({
    name: "",
    family: "",
    mobile: "",
    email: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        family: user.family || "",
        mobile: user.mobile || "",
        email: user.email || ""
      });
      setError("");
    }
  }, [user]);

  const handleInputChange = (field: keyof UpdateAdminUserRequest, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSubmitting(true);
    setError("");

    try {
      const { userService } = await import('@/services/users');
      await userService.updateAdminUser(user.id, formData);
      
      onUserUpdated();
      onClose();
    } catch (err: unknown) {
      console.error('User update error:', err);
      
      let errorMessage = "خطا در به‌روزرسانی کاربر";
      
      if (err && typeof err === 'object') {
        if ('message' in err) {
          const msg = (err as { message: string }).message;
          errorMessage = msg === 'Failed to fetch' 
            ? 'اتصال به سرور برقرار نشد. لطفاً اتصال اینترنت خود را بررسی کنید.'
            : msg;
        }
      } else if (err instanceof Error) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">ویرایش کاربر</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            disabled={isSubmitting}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-800 mb-2">کاربر:</h3>
          <p className="text-gray-700">{user.name} {user.family}</p>
          <p className="text-sm text-gray-600">{user.email}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-right">
              {error}
            </div>
          )}

          <div>
            <Label htmlFor="name" className="text-right">نام</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="نام"
              disabled={isSubmitting}
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="family" className="text-right">نام خانوادگی</Label>
            <Input
              id="family"
              value={formData.family}
              onChange={(e) => handleInputChange('family', e.target.value)}
              placeholder="نام خانوادگی"
              disabled={isSubmitting}
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="mobile" className="text-right">موبایل</Label>
            <Input
              id="mobile"
              value={formData.mobile}
              onChange={(e) => handleInputChange('mobile', e.target.value)}
              placeholder="موبایل"
              disabled={isSubmitting}
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="email" className="text-right">ایمیل</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="ایمیل"
              disabled={isSubmitting}
              className="mt-1"
            />
          </div>

          <div className="flex gap-3 mt-6">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold"
            >
              {isSubmitting ? "در حال به‌روزرسانی..." : "به‌روزرسانی"}
            </Button>
            <Button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold"
            >
              انصراف
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

