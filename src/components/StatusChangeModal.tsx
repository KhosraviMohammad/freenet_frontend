"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";
import { AdminUser, UpdateUserStatusRequest } from "@/interfaces";

interface StatusChangeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStatusChanged: () => void;
  user: AdminUser | null;
  isLoading?: boolean;
}

export default function StatusChangeModal({
  isOpen,
  onClose,
  onStatusChanged,
  user
}: StatusChangeModalProps) {
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      setSelectedStatus(user.status);
      setStatusMessage(user.status_message || "");
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSubmitting(true);
    setError("");

    try {
      const statusData: UpdateUserStatusRequest = {
        status: selectedStatus as 'ACTIVE' | 'INACTIVE' | 'SUSPENDED',
        status_message: statusMessage || ""
      };

      // Import userService dynamically to avoid circular imports
      const { userService } = await import('@/services/users');
      await userService.updateUserStatus(user.id, statusData);
      
      onStatusChanged();
      onClose();
    } catch (err: unknown) {
      console.error('Status change error:', err);
      
      let errorMessage = "خطا در تغییر وضعیت کاربر";
      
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
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">تغییر وضعیت کاربر</h2>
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
            <Label className="text-right">وضعیت جدید</Label>
            <Select 
              value={selectedStatus} 
              onValueChange={setSelectedStatus}
              disabled={isSubmitting}
            >
              <SelectTrigger>
                <SelectValue placeholder="انتخاب وضعیت" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ACTIVE">فعال</SelectItem>
                <SelectItem value="INACTIVE">غیرفعال</SelectItem>
                <SelectItem value="SUSPENDED">معلق</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-right">پیام وضعیت (اختیاری)</Label>
            <Textarea
              value={statusMessage}
              onChange={(e) => setStatusMessage(e.target.value)}
              placeholder="دلیل تغییر وضعیت..."
              rows={3}
              disabled={isSubmitting}
            />
          </div>

          <div className="flex gap-3 mt-6">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold"
            >
              {isSubmitting ? "در حال تغییر..." : "تغییر وضعیت"}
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
