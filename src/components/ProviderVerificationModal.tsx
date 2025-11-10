"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";
import { AdminProvider, UpdateProviderVerificationRequest } from "@/interfaces";
import { providerService } from "@/services/providers";
import { toast } from "sonner";

interface ProviderVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerificationChanged: () => void;
  provider: AdminProvider | null;
  isLoading?: boolean;
}

export default function ProviderVerificationModal({
  isOpen,
  onClose,
  onVerificationChanged,
  provider
}: ProviderVerificationModalProps) {
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [verificationMessage, setVerificationMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (provider) {
      setSelectedStatus(provider.verification_status);
      setVerificationMessage(provider.verification_message || "");
    }
  }, [provider]);

  // Helper function to translate English error messages to Persian
  const translateError = (errorMessage: string): string => {
    const errorLower = errorMessage.toLowerCase().trim();
    
    // Handle verification message required when rejecting
    if (errorLower.includes('verification message is required') || 
        errorLower.includes('verification_message must be a string') ||
        errorLower.includes('verification_message is required')) {
      return 'هنگام رد کردن تأمین‌کننده، پیام تایید الزامی است';
    }
    
    // Handle verification status errors
    if (errorLower.includes('verification_status should not be empty') ||
        errorLower.includes('verification_status must be one of the following values')) {
      return 'وضعیت تایید الزامی است و باید یکی از مقادیر زیر باشد: در انتظار، تایید شده، رد شده';
    }
    
    if (errorLower.includes('verification_status') && errorLower.includes('required')) {
      return 'وضعیت تایید الزامی است';
    }
    
    if (errorLower.includes('verification_status') && errorLower.includes('must be')) {
      return 'وضعیت تایید باید یکی از مقادیر زیر باشد: در انتظار، تایید شده، رد شده';
    }
    
    // Handle network errors
    if (errorLower.includes('failed to fetch') || errorLower.includes('network')) {
      return 'اتصال به سرور برقرار نشد. لطفاً اتصال اینترنت خود را بررسی کنید.';
    }
    
    // If message contains common English words but no pattern matched, return generic message
    if (/[a-z]/.test(errorMessage) && !/[آ-ی]/.test(errorMessage)) {
      return 'خطا در اعتبارسنجی فیلدها';
    }
    
    return errorMessage;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!provider) return;

    // Validate required fields
    if (!selectedStatus) {
      const errorMsg = 'وضعیت تایید الزامی است';
      setError(errorMsg);
      toast.error(errorMsg);
      return;
    }

    // Validate verification message when rejecting
    if (selectedStatus === 'REJECTED' && !verificationMessage.trim()) {
      const errorMsg = 'هنگام رد کردن تأمین‌کننده، پیام تایید الزامی است';
      setError(errorMsg);
      toast.error(errorMsg);
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const verificationData: UpdateProviderVerificationRequest = {
        verification_status: selectedStatus as 'PENDING' | 'APPROVED' | 'REJECTED',
        verification_message: verificationMessage || undefined
      };

      await providerService.updateProviderVerification(provider.id, verificationData);
      
      toast.success("وضعیت تایید تغییر کرد");
      onVerificationChanged();
      onClose();
    } catch (err: unknown) {
      console.error('Verification change error:', err);
      
      let errorMessage = "خطا در تغییر وضعیت تایید";
      
      if (err && typeof err === 'object') {
        const apiError = err as { message?: string; errors?: Record<string, string[]> };
        
        // Check for errors object with field-specific errors
        if (apiError.errors) {
          const errorMessages: string[] = [];
          Object.entries(apiError.errors).forEach(([, messages]) => {
            messages.forEach(msg => {
              errorMessages.push(translateError(msg));
            });
          });
          if (errorMessages.length > 0) {
            errorMessage = errorMessages.join('، ');
          }
        } else if (apiError.message) {
          errorMessage = translateError(apiError.message);
        }
      } else if (err instanceof Error) {
        errorMessage = translateError(err.message);
      }
      
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen || !provider) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">تغییر وضعیت تایید ارائه‌دهنده</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            disabled={isSubmitting}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-800 mb-2">ارائه‌دهنده:</h3>
          <p className="text-gray-700">{provider.company_name || '-'}</p>
          {provider.user && (
            <>
              <p className="text-sm text-gray-600">{provider.user.name || ''} {provider.user.family || ''}</p>
              <p className="text-sm text-gray-600">{provider.user.mobile || '-'}</p>
            </>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-right">
              {error}
            </div>
          )}

          <div>
            <Label className="text-right">وضعیت تایید <span className="text-red-500">*</span></Label>
            <Select 
              value={selectedStatus} 
              onValueChange={(value) => {
                setSelectedStatus(value);
                setError(""); // Clear error when status changes
              }}
              disabled={isSubmitting}
            >
              <SelectTrigger>
                <SelectValue placeholder="انتخاب وضعیت" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PENDING">در انتظار</SelectItem>
                <SelectItem value="APPROVED">تایید شده</SelectItem>
                <SelectItem value="REJECTED">رد شده</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-right">
              پیام تایید {selectedStatus === 'REJECTED' && <span className="text-red-500">*</span>}
              {selectedStatus !== 'REJECTED' && <span className="text-gray-500 text-xs">(اختیاری)</span>}
            </Label>
            <Textarea
              value={verificationMessage}
              onChange={(e) => {
                setVerificationMessage(e.target.value);
                setError(""); // Clear error when message changes
              }}
              placeholder={selectedStatus === 'REJECTED' ? "پیام رد تأمین‌کننده (الزامی)..." : "پیام مربوط به تایید یا رد..."}
              rows={3}
              disabled={isSubmitting}
              className={selectedStatus === 'REJECTED' && !verificationMessage.trim() ? 'border-red-300' : ''}
            />
            {selectedStatus === 'REJECTED' && (
              <p className="text-xs text-red-600 mt-1 text-right">
                هنگام رد کردن تأمین‌کننده، پیام تایید الزامی است
              </p>
            )}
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

