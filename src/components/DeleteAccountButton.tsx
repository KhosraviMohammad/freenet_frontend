'use client';

import { useState } from 'react';
import { userService } from '@/services/users';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function DeleteAccountButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const handleDeleteAccount = async () => {
    try {
      setLoading(true);
      await userService.deleteMyAccount();
      toast.success('حساب کاربری با موفقیت غیرفعال شد');
      
      // Clear tokens and redirect to login
      if (typeof window !== 'undefined') {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        sessionStorage.removeItem('access_token');
        sessionStorage.removeItem('refresh_token');
      }
      
      setTimeout(() => {
        router.push('/login');
      }, 1500);
    } catch (error) {
      console.error('Error deleting account:', error);
      const errorObj = error as { message?: string };
      toast.error(errorObj?.message || 'خطا در غیرفعال کردن حساب کاربری');
    } finally {
      setLoading(false);
      setShowConfirmDialog(false);
    }
  };

  return (
    <>
      <Card className="p-6 border-red-200">
        <h2 className="text-xl font-bold text-red-600 mb-4 text-right">منطقه خطرناک</h2>
        <p className="text-gray-600 mb-4 text-right">
          با غیرفعال کردن حساب کاربری، دیگر نمی‌توانید وارد سیستم شوید. این عمل قابل بازگشت نیست.
        </p>
        <div className="flex justify-end">
          <Button 
            variant="destructive" 
            onClick={() => setShowConfirmDialog(true)}
          >
            غیرفعال کردن حساب کاربری
          </Button>
        </div>
      </Card>

      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-right">تأیید غیرفعال کردن حساب</DialogTitle>
            <DialogDescription className="text-right">
              آیا مطمئن هستید که می‌خواهید حساب کاربری خود را غیرفعال کنید؟ این عمل قابل بازگشت نیست و شما نمی‌توانید دوباره با این حساب وارد شوید.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowConfirmDialog(false)}
              disabled={loading}
            >
              انصراف
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDeleteAccount}
              disabled={loading}
            >
              {loading ? 'در حال غیرفعال کردن...' : 'بله، غیرفعال کن'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

