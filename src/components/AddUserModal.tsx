"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X } from "lucide-react";
import { userService } from "@/services/users";
import { roleService } from "@/services/roles";
import { CreateAdminUserRequest, Role } from "@/interfaces";
import { ApiError } from "@/interfaces/api";

interface AddUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUserAdded: () => void;
}

// Helper function to translate English error messages to Persian
const translateError = (errorMessage: string): string => {
  const errorLower = errorMessage.toLowerCase().trim();
  
  // Field name translations
  const fieldTranslations: Record<string, string> = {
    'name': 'نام',
    'family': 'نام خانوادگی',
    'email': 'ایمیل',
    'mobile': 'شماره موبایل',
    'password': 'رمز عبور',
    'role_id': 'نقش',
    'role': 'نقش'
  };

  // Common direct translations
  if (/field.*required|is required|required field/i.test(errorLower)) {
    const fieldMatch = Object.entries(fieldTranslations).find(([key]) => 
      errorLower.includes(key)
    );
    if (fieldMatch) {
      return `${fieldMatch[1]} الزامی است`;
    }
    return 'این فیلد الزامی است';
  }
  
  if (/invalid.*format|format.*invalid|invalid email|invalid mobile/i.test(errorLower)) {
    const fieldMatch = Object.entries(fieldTranslations).find(([key]) => 
      errorLower.includes(key)
    );
    if (fieldMatch) {
      return `فرمت ${fieldMatch[1]} نامعتبر است`;
    }
    return 'فرمت نامعتبر است';
  }
  
  if (/already exists|already registered|duplicate|already.*use/i.test(errorLower)) {
    const fieldMatch = Object.entries(fieldTranslations).find(([key]) => 
      errorLower.includes(key)
    );
    if (fieldMatch) {
      return `این ${fieldMatch[1]} قبلاً ثبت شده است`;
    }
    return 'این مقدار قبلاً ثبت شده است';
  }
  
  if (/too short|minimum|min.*length|at least|must be at least/i.test(errorLower)) {
    // Extract number if present (e.g., "at least 8 characters")
    const numberMatch = errorLower.match(/(\d+)/);
    const number = numberMatch ? numberMatch[1] : '';
    
    const fieldMatch = Object.entries(fieldTranslations).find(([key]) => 
      errorLower.includes(key)
    );
    if (fieldMatch) {
      return number 
        ? `${fieldMatch[1]} باید حداقل ${number} کاراکتر باشد`
        : `${fieldMatch[1]} بسیار کوتاه است`;
    }
    return number 
      ? `باید حداقل ${number} کاراکتر باشد`
      : 'مقدار وارد شده بسیار کوتاه است';
  }
  
  if (/too long|maximum|max.*length/i.test(errorLower)) {
    const fieldMatch = Object.entries(fieldTranslations).find(([key]) => 
      errorLower.includes(key)
    );
    if (fieldMatch) {
      return `${fieldMatch[1]} بسیار طولانی است`;
    }
    return 'مقدار وارد شده بسیار طولانی است';
  }
  
  if (/not found|does not exist|doesn't exist/i.test(errorLower)) {
    return 'یافت نشد';
  }
  
  if (/unauthorized|forbidden|access denied/i.test(errorLower)) {
    return 'دسترسی مجاز نیست';
  }
  
  if (/network|connection|fetch failed/i.test(errorLower)) {
    return 'خطا در اتصال به سرور';
  }
  
  if (/server error|internal error/i.test(errorLower)) {
    return 'خطای سرور رخ داده است';
  }
  
  // If message contains common English words but no pattern matched, try basic replacement
  let translated = errorMessage;
  for (const [field, persianName] of Object.entries(fieldTranslations)) {
    translated = translated.replace(new RegExp(`\\b${field}\\b`, 'gi'), persianName);
  }
  
  // If still contains English, return a generic Persian message
  if (/[a-z]/.test(errorLower) && !errorMessage.includes('خطا') && !errorMessage.includes('نامعتبر')) {
    return 'خطا در اعتبارسنجی فیلدها';
  }
  
  return translated;
};

export default function AddUserModal({ isOpen, onClose, onUserAdded }: AddUserModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    family: "",
    email: "",
    mobile: "",
    password: "",
    role_id: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [roles, setRoles] = useState<Role[]>([]);
  const [rolesLoading, setRolesLoading] = useState(false);

  const loadRoles = useCallback(async () => {
    try {
      setRolesLoading(true);
      const rolesData = await roleService.getRoles();
      setRoles(rolesData);
      // Set default role if available
      if (rolesData.length > 0 && !formData.role_id) {
        setFormData(prev => ({ ...prev, role_id: rolesData[0].id.toString() }));
      }
    } catch (error) {
      console.error('Error loading roles:', error);
    } finally {
      setRolesLoading(false);
    }
  }, [formData.role_id]);

  useEffect(() => {
    if (isOpen) {
      loadRoles();
    } else {
      // Clear errors when modal closes
      setError("");
      setFieldErrors({});
    }
  }, [isOpen, loadRoles]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setFieldErrors({});

    try {
      // Build userData object, only including defined non-empty optional fields
      const userData: CreateAdminUserRequest = {
        mobile: formData.mobile,
        password: formData.password,
        role_id: formData.role_id, // Keep as string (UUID format expected by API)
      };

      // Add optional fields only if they have values
      if (formData.name && formData.name.trim()) {
        userData.name = formData.name.trim();
      }
      if (formData.family && formData.family.trim()) {
        userData.family = formData.family.trim();
      }
      if (formData.email && formData.email.trim()) {
        userData.email = formData.email.trim();
      }

      await userService.createAdminUser(userData);
      setFormData({ name: "", family: "", email: "", mobile: "", password: "", role_id: "" });
      onUserAdded();
      onClose();
    } catch (err: unknown) {
      console.error('Error in createAdminUser:', err);
      
      // Handle ApiError structure
      type ExtendedApiError = ApiError | { message?: string | string[]; errors?: Record<string, string[]>; error?: string };
      const apiErr = err as ExtendedApiError | null | undefined;
      
      // Helper to map error message to field name
      const mapMessageToField = (message: string): string | null => {
        const msgLower = message.toLowerCase();
        if (msgLower.includes('password') || msgLower.includes('رمز')) return 'password';
        if (msgLower.includes('mobile') || msgLower.includes('phone') || msgLower.includes('موبایل')) return 'mobile';
        if (msgLower.includes('email') || msgLower.includes('ایمیل')) return 'email';
        if (msgLower.includes('name') && !msgLower.includes('family') || msgLower.includes('نام') && !msgLower.includes('خانوادگی')) return 'name';
        if (msgLower.includes('family') || msgLower.includes('خانوادگی')) return 'family';
        if (msgLower.includes('role') || msgLower.includes('نقش')) return 'role_id';
        return null;
      };
      
      // Handle message as array (e.g., { message: ["Password must be at least 8 characters."] })
      if (apiErr?.message && Array.isArray(apiErr.message) && apiErr.message.length > 0) {
        const mapped: Record<string, string> = {};
        apiErr.message.forEach((msg: string) => {
          const field = mapMessageToField(msg);
          const translatedMsg = translateError(msg);
          if (field) {
            mapped[field] = translatedMsg;
          } else {
            // If we can't map to a field, add to general error
            setError(translatedMsg);
          }
        });
        
        if (Object.keys(mapped).length > 0) {
          setFieldErrors(mapped);
          const errorMsg = (apiErr && 'error' in apiErr && apiErr.error) ? translateError(apiErr.error) : "لطفاً خطاهای زیر را بررسی کنید";
          setError(errorMsg);
        }
      }
      // Handle errors object with field-specific errors
      else if (apiErr?.errors && typeof apiErr.errors === 'object' && !Array.isArray(apiErr.errors)) {
        const mapped: Record<string, string> = {};
        Object.entries(apiErr.errors).forEach(([key, messages]) => {
          if (Array.isArray(messages) && messages.length > 0) {
            const message = typeof messages[0] === 'string' ? messages[0] : String(messages[0]);
            mapped[key] = translateError(message);
          } else if (typeof messages === 'string') {
            mapped[key] = translateError(messages);
          }
        });
        
        if (Object.keys(mapped).length > 0) {
          setFieldErrors(mapped);
          setError(apiErr.message ? (Array.isArray(apiErr.message) ? translateError(apiErr.message[0]) : translateError(apiErr.message)) : "لطفاً خطاهای زیر را بررسی کنید");
        } else {
          const errorMsg = apiErr.message ? (Array.isArray(apiErr.message) ? apiErr.message[0] : apiErr.message) : (apiErr && 'error' in apiErr && apiErr.error ? apiErr.error : "خطا در ایجاد کاربر");
          setError(translateError(errorMsg));
        }
      } 
      // Handle message as string
      else if (apiErr?.message && typeof apiErr.message === 'string') {
        const field = mapMessageToField(apiErr.message);
        if (field) {
          setFieldErrors({ [field]: translateError(apiErr.message) });
          setError("لطفاً خطاهای زیر را بررسی کنید");
        } else {
          setError(translateError(apiErr.message));
        }
      }
      // Handle error field as fallback
      else if (apiErr && 'error' in apiErr && apiErr.error) {
        setError(translateError(apiErr.error));
      }
      // Handle Error instance
      else if (err instanceof Error) {
        setError(translateError(err.message));
      } 
      // Handle string errors
      else if (typeof err === 'string') {
        setError(translateError(err));
      }
      // Fallback
      else {
        setError("خطا در ایجاد کاربر");
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">افزودن کاربر جدید</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {(error || Object.keys(fieldErrors).length > 0) && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-right">
              {error || "لطفاً خطاهای زیر را بررسی کنید"}
            </div>
          )}

          <div>
            <Label className="text-right">نام</Label>
            <Input
              type="text"
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
                if (fieldErrors.name) {
                  setFieldErrors({ ...fieldErrors, name: "" });
                }
              }}
              placeholder="نام کاربر"
              className={fieldErrors.name ? "border-red-500" : ""}
              required
            />
            {fieldErrors.name && (
              <p className="mt-1 text-sm text-red-600 text-right">{fieldErrors.name}</p>
            )}
          </div>

          <div>
            <Label className="text-right">نام خانوادگی</Label>
            <Input
              type="text"
              value={formData.family}
              onChange={(e) => {
                setFormData({ ...formData, family: e.target.value });
                if (fieldErrors.family) {
                  setFieldErrors({ ...fieldErrors, family: "" });
                }
              }}
              placeholder="نام خانوادگی کاربر"
              className={fieldErrors.family ? "border-red-500" : ""}
              required
            />
            {fieldErrors.family && (
              <p className="mt-1 text-sm text-red-600 text-right">{fieldErrors.family}</p>
            )}
          </div>

          <div>
            <Label className="text-right">ایمیل</Label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (fieldErrors.email) {
                  setFieldErrors({ ...fieldErrors, email: "" });
                }
              }}
              placeholder="example@email.com"
              className={fieldErrors.email ? "border-red-500" : ""}
            />
            {fieldErrors.email && (
              <p className="mt-1 text-sm text-red-600 text-right">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <Label className="text-right">شماره موبایل</Label>
            <Input
              type="tel"
              value={formData.mobile}
              onChange={(e) => {
                setFormData({ ...formData, mobile: e.target.value });
                if (fieldErrors.mobile) {
                  setFieldErrors({ ...fieldErrors, mobile: "" });
                }
              }}
              placeholder="09123456789"
              className={fieldErrors.mobile ? "border-red-500" : ""}
              required
            />
            {fieldErrors.mobile && (
              <p className="mt-1 text-sm text-red-600 text-right">{fieldErrors.mobile}</p>
            )}
          </div>

          <div>
            <Label className="text-right">رمز عبور</Label>
            <Input
              type="password"
              value={formData.password}
              onChange={(e) => {
                setFormData({ ...formData, password: e.target.value });
                if (fieldErrors.password) {
                  setFieldErrors({ ...fieldErrors, password: "" });
                }
              }}
              placeholder="رمز عبور کاربر"
              className={fieldErrors.password ? "border-red-500" : ""}
              required
            />
            {fieldErrors.password && (
              <p className="mt-1 text-sm text-red-600 text-right">{fieldErrors.password}</p>
            )}
          </div>

          <div>
            <Label className="text-right">نقش</Label>
            <Select 
              value={formData.role_id} 
              onValueChange={(value) => setFormData({ ...formData, role_id: value })}
              disabled={rolesLoading}
            >
              <SelectTrigger>
                <SelectValue placeholder={rolesLoading ? "در حال بارگذاری..." : "انتخاب نقش"} />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role.id} value={role.id.toString()}>
                    {role.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {fieldErrors.role_id && (
              <p className="mt-1 text-sm text-red-600 text-right">{fieldErrors.role_id}</p>
            )}
          </div>

          <div className="flex gap-3 mt-6">
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold"
            >
              {isLoading ? "در حال ایجاد..." : "افزودن"}
            </Button>
            <Button
              type="button"
              onClick={onClose}
              disabled={isLoading}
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
