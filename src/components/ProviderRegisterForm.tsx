"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X, Eye, EyeOff, ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { useRouter } from "next/navigation";
import { providerService } from "@/services/providers";
import { otpService } from "@/services/otp";
import { fileService } from "@/services/files";
import { maskPhoneNumber, translateError } from "@/lib/utils";
import { Upload, FileText } from "lucide-react";

type Step = "personal-info" | "company-info" | "files" | "otp" | "confirm";

interface UploadedFile {
  id: string;
  file: File;
  url: string;
  uploading: boolean;
}

function isValidIranMobile(mobile: string): boolean {
  return /^09\d{9}$/.test(mobile);
}

// Validate name fields (only Persian/English letters and spaces)
function isValidName(name: string): boolean {
  // Persian letters: \u0600-\u06FF, English letters: a-zA-Z, spaces, and Persian/English numbers are not allowed
  return /^[\u0600-\u06FFa-zA-Z\s]+$/.test(name) && !/\d/.test(name);
}

// Validate password (only English characters, numbers, and special characters - no Persian)
function isValidPassword(password: string): boolean {
  // Check if password contains Persian characters
  const persianRegex = /[\u0600-\u06FF]/;
  return !persianRegex.test(password);
}

// Calculate password strength
function getPasswordStrength(password: string): { strength: 'weak' | 'medium' | 'strong'; message: string } {
  if (password.length < 6) {
    return { strength: 'weak', message: 'رمز عبور باید حداقل ۶ کاراکتر باشد' };
  }
  
  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;
  
  if (strength <= 2) {
    return { strength: 'weak', message: 'رمز عبور ضعیف است' };
  } else if (strength <= 3) {
    return { strength: 'medium', message: 'رمز عبور متوسط است' };
  } else {
    return { strength: 'strong', message: 'رمز عبور قوی است' };
  }
}

export default function ProviderRegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [family, setFamily] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [representativeName, setRepresentativeName] = useState("");
  const [address, setAddress] = useState("");
  const [fieldOfActivity, setFieldOfActivity] = useState("");
  const [filesUrls, setFilesUrls] = useState<string[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [passwordStrength, setPasswordStrength] = useState<{ strength: 'weak' | 'medium' | 'strong'; message: string } | null>(null);

  // steps
  const [currentStep, setCurrentStep] = useState<Step>("personal-info");
  const [otpSent, setOtpSent] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  // Auto-send OTP when entering OTP step
  useEffect(() => {
    if (currentStep === "otp" && !otpSent) {
      const sendOtpOnMount = async () => {
        setSendingOtp(true);
        try {
          // Use messageId '3' for registration
          await otpService.sendOtp(mobile, '3');
          toast.success("کد تایید ارسال شد");
          setOtpSent(true);
          setResendCooldown(120); // Start 120 second countdown
        } catch (error) {
          console.error("Error sending OTP:", error);
          const errorMessage = error instanceof Error ? translateError(error.message) : "لطفاً دوباره تلاش کنید";
          toast.error("خطا در ارسال کد تایید", {
            description: errorMessage,
          });
          // Move back to files step if OTP fails and reset otpSent
          setOtpSent(false);
          setCurrentStep("files");
        } finally {
          setSendingOtp(false);
        }
      };
      sendOtpOnMount();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep]);

  // Countdown timer effect
  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => {
        setResendCooldown(resendCooldown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  async function nextStep() {
    // Validate current step before proceeding
    if (currentStep === "personal-info") {
      const personalErrors = [];
      if (!name.trim()) personalErrors.push("نام الزامی است");
      else if (!isValidName(name)) personalErrors.push("نام باید فقط شامل حروف فارسی یا انگلیسی باشد");
      if (!family.trim()) personalErrors.push("نام خانوادگی الزامی است");
      else if (!isValidName(family)) personalErrors.push("نام خانوادگی باید فقط شامل حروف فارسی یا انگلیسی باشد");
      if (!nationalId.trim()) personalErrors.push("کد ملی الزامی است");
      else if (!/^\d{10}$/.test(nationalId)) personalErrors.push("کد ملی باید ۱۰ رقم باشد");
      if (!mobile.trim()) personalErrors.push("شماره موبایل الزامی است");
      else if (!isValidIranMobile(mobile)) personalErrors.push("شماره موبایل باید با ۰۹ شروع شده و ۱۱ رقم باشد");
      if (!password.trim()) personalErrors.push("رمز عبور الزامی است");
      else if (!isValidPassword(password)) personalErrors.push("رمز عبور نباید شامل کاراکترهای فارسی باشد");
      else if (password.length < 6) personalErrors.push("رمز عبور باید حداقل ۶ کاراکتر باشد");
      if (confirmPassword !== password) personalErrors.push("تکرار رمز عبور با رمز عبور مطابقت ندارد");
      
      if (personalErrors.length > 0) {
        toast.error("خطا در اطلاعات شخصی", {
          description: personalErrors.join("، "),
          duration: 4000,
        });
        return;
      }
    }
    
    if (currentStep === "company-info") {
      const companyErrors = [];
      if (!companyName.trim()) companyErrors.push("نام شرکت الزامی است");
      else if (!isValidName(companyName)) companyErrors.push("نام شرکت باید فقط شامل حروف فارسی یا انگلیسی باشد");
      if (!representativeName.trim()) companyErrors.push("نام نماینده الزامی است");
      else if (!isValidName(representativeName)) companyErrors.push("نام نماینده باید فقط شامل حروف فارسی یا انگلیسی باشد");
      if (!address.trim()) companyErrors.push("آدرس الزامی است");
      if (!fieldOfActivity.trim()) companyErrors.push("حوزه فعالیت الزامی است");
      
      if (companyErrors.length > 0) {
        toast.error("خطا در اطلاعات شرکت", {
          description: companyErrors.join("، "),
          duration: 4000,
        });
        return;
      }
    }
    
    if (currentStep === "files") {
      // Check if there are still uploading files
      const hasUploadingFiles = uploadedFiles.some(f => f.uploading);
      if (hasUploadingFiles) {
        toast.error("لطفاً صبر کنید تا آپلود فایل‌ها کامل شود", {
            duration: 4000,
          });
          return;
      }
      
      // Move to OTP step (OTP will be sent automatically via useEffect)
      setCurrentStep("otp");
      return;
    }

    if (currentStep === "otp") {
      // Move to confirm only if OTP is verified
      await handleOtpVerification();
      return;
    }

    setCurrentStep((prev) => {
      if (prev === "personal-info") return "company-info";
      if (prev === "company-info") return "files";
      return prev;
    });
  }

  function prevStep() {
    setCurrentStep((prev) => {
      if (prev === "company-info") return "personal-info";
      if (prev === "files") {
        setOtpSent(false); // Reset OTP sent when going back from files
        setResendCooldown(0); // Reset countdown
        return "company-info";
      }
      if (prev === "otp") {
        setOtpSent(false); // Reset OTP sent when going back from OTP
        setResendCooldown(0); // Reset countdown
        return "files";
      }
      if (prev === "confirm") return "otp";
      return prev;
    });
  }

  // Handle OTP verification
  const handleOtpVerification = async () => {
    if (!otp) {
      toast.error("لطفاً کد تایید را وارد کنید");
      return;
    }

    setSendingOtp(true);
    try {
      const isValid = await otpService.verifyOtp(mobile, otp);
      if (isValid) {
        setCurrentStep("confirm");
      } else {
        toast.error("کد تایید نامعتبر است");
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? translateError(error.message) : "خطا در بررسی کد تایید";
      toast.error("خطا در بررسی کد تایید", {
        description: errorMessage !== "خطا در بررسی کد تایید" ? errorMessage : undefined,
      });
    } finally {
      setSendingOtp(false);
    }
  };

  // Handle resend OTP
  const handleResendOtp = async () => {
    if (resendCooldown > 0) return; // Prevent resend if cooldown is active
    
    setSendingOtp(true);
    try {
      await otpService.sendOtp(mobile);
      toast.success("کد تایید مجدداً ارسال شد");
      setOtp("");
      setResendCooldown(120); // Reset countdown to 120 seconds
    } catch (error) {
      const errorMessage = error instanceof Error ? translateError(error.message) : "خطا در ارسال مجدد کد";
      toast.error("خطا در ارسال مجدد کد", {
        description: errorMessage !== "خطا در ارسال مجدد کد" ? errorMessage : undefined,
      });
    } finally {
      setSendingOtp(false);
    }
  };

  // Handle file upload
  const handleFileUpload = async (file: File) => {
    if (!fileService.validateFileType(file)) {
      toast.error("نوع فایل نامعتبر است", {
        description: "فقط فایل‌های تصویر، ویدیو و PDF مجاز است",
      });
      return;
    }

    if (!fileService.validateFileSize(file, 50)) {
      toast.error("حجم فایل بیش از حد مجاز است", {
        description: "حداکثر حجم فایل 50 مگابایت است",
      });
      return;
    }

    const fileId = Math.random().toString(36).substring(2, 9);
    const newFile: UploadedFile = {
      id: fileId,
      file,
      url: "",
      uploading: true,
    };

    setUploadedFiles((prev) => [...prev, newFile]);

    try {
      const response = await fileService.uploadFile(file, {
        onProgress: (progress) => {
          console.log(`Upload progress: ${progress}%`);
        },
        onSuccess: (result) => {
          console.log("File uploaded successfully:", result);
        },
        onError: (error) => {
          console.error("Upload error:", error);
        },
      });

      setUploadedFiles((prev) =>
        prev.map((f) =>
          f.id === fileId ? { ...f, url: response.publicUrl, uploading: false } : f
        )
      );

      setFilesUrls((prev) => [...prev, response.publicUrl]);
      toast.success("فایل با موفقیت آپلود شد");
    } catch (error) {
      console.error("Upload error:", error);
      const errorMessage = error instanceof Error ? translateError(error.message) : "لطفاً دوباره تلاش کنید";
      toast.error("خطا در آپلود فایل", {
        description: errorMessage,
      });
      setUploadedFiles((prev) => prev.filter((f) => f.id !== fileId));
    }
  };

  // Handle file input change
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        handleFileUpload(files[i]);
      }
    }
  };

  // Handle drag and drop
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        handleFileUpload(files[i]);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  // function goToStep(step: Step) {
  //   setCurrentStep(step);
  // }

  // Individual field validation
  const validateField = (fieldName: string, value: string) => {
    let error = "";
    
    switch (fieldName) {
      case "name":
        if (!value.trim()) error = "نام الزامی است";
        else if (!isValidName(value)) error = "نام باید فقط شامل حروف فارسی یا انگلیسی باشد";
        break;
      case "family":
        if (!value.trim()) error = "نام خانوادگی الزامی است";
        else if (!isValidName(value)) error = "نام خانوادگی باید فقط شامل حروف فارسی یا انگلیسی باشد";
        break;
      case "nationalId":
        if (!value.trim()) {
          error = "کد ملی الزامی است";
        } else if (!/^\d{10}$/.test(value)) {
          error = "کد ملی باید ۱۰ رقم باشد";
        }
        break;
      case "mobile":
        if (!value.trim()) {
          error = "شماره موبایل الزامی است";
        } else if (!isValidIranMobile(value)) {
          error = "شماره موبایل باید با ۰۹ شروع شده و ۱۱ رقم باشد";
        }
        break;
      case "password":
        if (!value.trim()) {
          error = "رمز عبور الزامی است";
          setPasswordStrength(null);
        } else if (!isValidPassword(value)) {
          error = "رمز عبور نباید شامل کاراکترهای فارسی باشد";
          setPasswordStrength(null);
        } else if (value.length < 6) {
          error = "رمز عبور باید حداقل ۶ کاراکتر باشد";
          setPasswordStrength(null);
        } else {
          const strength = getPasswordStrength(value);
          setPasswordStrength(strength);
        }
        break;
      case "confirmPassword":
        if (value !== password) {
          error = "تکرار رمز عبور با رمز عبور مطابقت ندارد";
        }
        break;
      case "companyName":
        if (!value.trim()) error = "نام شرکت الزامی است";
        else if (!isValidName(value)) error = "نام شرکت باید فقط شامل حروف فارسی یا انگلیسی باشد";
        break;
      case "representativeName":
        if (!value.trim()) error = "نام نماینده الزامی است";
        else if (!isValidName(value)) error = "نام نماینده باید فقط شامل حروف فارسی یا انگلیسی باشد";
        break;
      case "address":
        if (!value.trim()) error = "آدرس الزامی است";
        break;
      case "fieldOfActivity":
        if (!value.trim()) error = "حوزه فعالیت الزامی است";
        break;
    }
    
    setFieldErrors(prev => ({ ...prev, [fieldName]: error }));
    return error === "";
  };

  // Validation functions
  const validateForm = () => {
    const errors: string[] = [];

    // Personal info validations
    if (!name.trim()) {
      errors.push("نام الزامی است");
    } else if (!isValidName(name)) {
      errors.push("نام باید فقط شامل حروف فارسی یا انگلیسی باشد");
    }
    if (!family.trim()) {
      errors.push("نام خانوادگی الزامی است");
    } else if (!isValidName(family)) {
      errors.push("نام خانوادگی باید فقط شامل حروف فارسی یا انگلیسی باشد");
    }
    if (!nationalId.trim()) {
      errors.push("کد ملی الزامی است");
    } else if (!/^\d{10}$/.test(nationalId)) {
      errors.push("کد ملی باید ۱۰ رقم باشد");
    }
    if (!mobile.trim()) {
      errors.push("شماره موبایل الزامی است");
    } else if (!isValidIranMobile(mobile)) {
      errors.push("شماره موبایل باید با ۰۹ شروع شده و ۱۱ رقم باشد");
    }
    if (!password.trim()) {
      errors.push("رمز عبور الزامی است");
    } else if (password.length < 6) {
      errors.push("رمز عبور باید حداقل ۶ کاراکتر باشد");
    }
    if (confirmPassword !== password) {
      errors.push("تکرار رمز عبور با رمز عبور مطابقت ندارد");
    }

    // Company info validations
    if (!companyName.trim()) {
      errors.push("نام شرکت الزامی است");
    } else if (!isValidName(companyName)) {
      errors.push("نام شرکت باید فقط شامل حروف فارسی یا انگلیسی باشد");
    }
    if (!representativeName.trim()) {
      errors.push("نام نماینده الزامی است");
    } else if (!isValidName(representativeName)) {
      errors.push("نام نماینده باید فقط شامل حروف فارسی یا انگلیسی باشد");
    }
    if (!address.trim()) {
      errors.push("آدرس الزامی است");
    }
    if (!fieldOfActivity.trim()) {
      errors.push("حوزه فعالیت الزامی است");
    }

    // Files validation - No validation needed since files are uploaded directly

    return errors;
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Only proceed with API call if we're on the confirm step
    if (currentStep !== "confirm") {
      return;
    }

    // Validate form
    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      toast.error("خطا در اطلاعات", {
        description: validationErrors.join("، "),
        duration: 4000,
      });
      return;
    }

    setLoading(true);
    try {
      const validFilesUrl = filesUrls.filter((u) => u.trim().length > 0);
      await providerService.registerProvider({
        name,
        family,
        national_id: nationalId,
        mobile,
        password,
        company_name: companyName,
        representative_name: representativeName,
        address,
        field_of_activity: fieldOfActivity,
        files_url: validFilesUrl,
      });

      toast.success("ثبت‌نام موفق", {
        description: "ثبت‌نام با موفقیت انجام شد",
        duration: 4000,
      });
      setName("");
      setFamily("");
      setNationalId("");
      setMobile("");
      setPassword("");
      setCompanyName("");
      setRepresentativeName("");
      setAddress("");
      setFieldOfActivity("");
      setConfirmPassword("");
      setFilesUrls([]);
      setUploadedFiles([]);
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (err: unknown) {
      console.error("Registration error:", err);
      
      // Convert all errors to Persian
      let persianError = "خطا در ثبت‌نام";
      let errorTitle = "خطا در ثبت‌نام";
      
      // Check if error is an ApiError object
      if (err && typeof err === 'object' && err !== null) {
        const apiError = err as { message?: string; errors?: Record<string, string[]> };
        
        // Check for errors object with field-specific errors
        if (apiError.errors) {
          // Prioritize national_id errors
          if (apiError.errors.national_id) {
            const nationalIdError = apiError.errors.national_id[0] || '';
            persianError = translateError(nationalIdError);
            if (nationalIdError.toLowerCase().includes('duplicate') || 
                nationalIdError.toLowerCase().includes('exists') ||
                nationalIdError.toLowerCase().includes('already') ||
                nationalIdError.toLowerCase().includes('تکراری') ||
                nationalIdError.toLowerCase().includes('قبلاً')) {
              errorTitle = "کد ملی تکراری";
            }
          }
          // Then check mobile errors
          else if (apiError.errors.mobile) {
            const mobileError = apiError.errors.mobile[0] || '';
            persianError = translateError(mobileError);
            if (mobileError.toLowerCase().includes('duplicate') || 
                mobileError.toLowerCase().includes('exists') ||
                mobileError.toLowerCase().includes('already') ||
                mobileError.toLowerCase().includes('تکراری') ||
                mobileError.toLowerCase().includes('قبلاً')) {
              errorTitle = "شماره موبایل تکراری";
            }
          }
          // Check other field errors
          else {
            const firstErrorKey = Object.keys(apiError.errors)[0];
            const firstError = apiError.errors[firstErrorKey]?.[0] || '';
            if (firstError) {
              persianError = translateError(firstError);
            }
          }
        }
        // Check for message property
        else if (apiError.message) {
          persianError = translateError(apiError.message);
          const errorMessage = apiError.message.toLowerCase();
          if (errorMessage.includes("national_id") && (errorMessage.includes("already exists") || 
              errorMessage.includes("duplicate") ||
              errorMessage.includes("تکراری") ||
              errorMessage.includes("قبلاً ثبت"))) {
            errorTitle = "کد ملی تکراری";
          } else if (errorMessage.includes("mobile") && (errorMessage.includes("already exists") || 
              errorMessage.includes("duplicate") ||
              errorMessage.includes("تکراری") ||
              errorMessage.includes("قبلاً ثبت"))) {
            errorTitle = "شماره موبایل تکراری";
          }
        }
      } 
      // Handle Error instance
      else if (err instanceof Error) {
        persianError = translateError(err.message);
        const errorMessage = err.message.toLowerCase();
        if (errorMessage.includes("national_id") && (errorMessage.includes("already exists") || 
            errorMessage.includes("duplicate") ||
            errorMessage.includes("تکراری") ||
            errorMessage.includes("قبلاً ثبت"))) {
          errorTitle = "کد ملی تکراری";
        } else if (errorMessage.includes("mobile") && (errorMessage.includes("already exists") || 
            errorMessage.includes("duplicate") ||
            errorMessage.includes("تکراری") ||
            errorMessage.includes("قبلاً ثبت"))) {
          errorTitle = "شماره موبایل تکراری";
        }
      }
      // Handle string errors
      else if (typeof err === 'string') {
        persianError = translateError(err);
      }
      
      toast.error(errorTitle, {
        description: persianError,
        duration: 5000,
      });
    } finally {
      setLoading(false);
    }
  }

  // personal info form
  const personalInfoForm = () => {
    return (
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-gray-700 mb-4 text-right">اطلاعات شخصی</h2>
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800 text-right">
            <strong>توجه:</strong> این فرم مخصوص ثبت‌نام شرکت‌ها و اشخاص حقوقی است. ثبت‌نام افراد حقیقی امکان‌پذیر نیست.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
              نام <span className="text-red-500">*</span>
            </label>
            <input
              className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-sm sm:text-base ${
                fieldErrors.name ? "border-red-500" : "border-gray-300"
              }`}
              value={name}
              onChange={(e) => {
                const value = e.target.value;
                setName(value);
                validateField("name", value);
              }}
              onKeyPress={(e) => {
                // Prevent numbers from being entered
                if (/\d/.test(e.key)) {
                  e.preventDefault();
                }
              }}
              placeholder="نام"
              required
            />
            {fieldErrors.name && (
              <p className="text-red-500 text-sm mt-1 text-right">{fieldErrors.name}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
              نام‌خانوادگی <span className="text-red-500">*</span>
            </label>
            <input
              className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-sm sm:text-base ${
                fieldErrors.family ? "border-red-500" : "border-gray-300"
              }`}
              value={family}
              onChange={(e) => {
                const value = e.target.value;
                setFamily(value);
                validateField("family", value);
              }}
              onKeyPress={(e) => {
                // Prevent numbers from being entered
                if (/\d/.test(e.key)) {
                  e.preventDefault();
                }
              }}
              placeholder="نام‌خانوادگی"
            />
            {fieldErrors.family && (
              <p className="text-red-500 text-sm mt-1 text-right">{fieldErrors.family}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
              کدملی <span className="text-red-500">*</span>
            </label>
            <input
              className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-sm sm:text-base ${
                fieldErrors.nationalId ? "border-red-500" : "border-gray-300"
              }`}
              value={nationalId}
              onChange={(e) => {
                setNationalId(e.target.value);
                validateField("nationalId", e.target.value);
              }}
              placeholder="کدملی"
              required
            />
            {fieldErrors.nationalId && (
              <p className="text-red-500 text-sm mt-1 text-right">{fieldErrors.nationalId}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
              موبایل <span className="text-red-500">*</span>
            </label>
            <input
              className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-sm sm:text-base text-left ${
                fieldErrors.mobile ? "border-red-500" : "border-gray-300"
              }`}
              value={mobile}
              onChange={(e) => {
                // Only allow digits
                const value = e.target.value.replace(/\D/g, '');
                setMobile(value);
                validateField("mobile", value);
              }}
              placeholder="09123456789"
              inputMode="numeric"
              dir="ltr"
              style={{ direction: 'ltr', textAlign: 'left' }}
              required
            />
            {fieldErrors.mobile && (
              <p className="text-red-500 text-sm mt-1 text-right">{fieldErrors.mobile}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
              رمز عبور <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 pr-10 sm:pr-12 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-sm sm:text-base ${
                  fieldErrors.password ? "border-red-500" : "border-gray-300"
                }`}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  validateField("password", e.target.value);
                }}
                placeholder="••••••••"
                dir="ltr"
                style={{ direction: 'ltr', textAlign: 'left' }}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute inset-y-0 right-0 px-2 sm:px-3 flex items-center text-gray-500 hover:text-gray-700"
                aria-label={showPassword ? "پنهان کردن رمز" : "نمایش رمز"}
              >
                {showPassword ? <EyeOff className="w-4 h-4 sm:w-5 sm:h-5" /> : <Eye className="w-4 h-4 sm:w-5 sm:h-5" />}
              </button>
            </div>
            {fieldErrors.password && (
              <p className="text-red-500 text-sm mt-1 text-right">{fieldErrors.password}</p>
            )}
            {passwordStrength && password && !fieldErrors.password && (
              <div className="mt-2">
                <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                  <div className={`h-2 rounded-full transition-all ${
                    passwordStrength.strength === 'weak' ? 'bg-red-500 w-1/3' :
                    passwordStrength.strength === 'medium' ? 'bg-yellow-500 w-2/3' :
                    'bg-green-500 w-full'
                  }`}></div>
                </div>
                <p className={`text-xs text-right ${
                  passwordStrength.strength === 'weak' ? 'text-red-600' :
                  passwordStrength.strength === 'medium' ? 'text-yellow-600' :
                  'text-green-600'
                }`}>
                  {passwordStrength.message}
                </p>
              </div>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
              تکرار رمز عبور <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 pr-10 sm:pr-12 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-sm sm:text-base ${
                  fieldErrors.confirmPassword ? "border-red-500" : "border-gray-300"
                }`}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  validateField("confirmPassword", e.target.value);
                }}
                placeholder="••••••••"
                dir="ltr"
                style={{ direction: 'ltr', textAlign: 'left' }}
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((v) => !v)}
                className="absolute inset-y-0 right-0 px-2 sm:px-3 flex items-center text-gray-500 hover:text-gray-700"
                aria-label={showConfirmPassword ? "پنهان کردن رمز" : "نمایش رمز"}
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4 sm:w-5 sm:h-5" /> : <Eye className="w-4 h-4 sm:w-5 sm:h-5" />}
              </button>
            </div>
            {fieldErrors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1 text-right">{fieldErrors.confirmPassword}</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // company info form
  const companyInfoForm = () => {
    return (
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-gray-700 mb-4 text-right">اطلاعات شرکت</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
            نام شرکت <span className="text-red-500">*</span>
          </label>
          <input
            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-sm sm:text-base ${
              fieldErrors.companyName ? "border-red-500" : "border-gray-300"
            }`}
            value={companyName}
            onChange={(e) => {
              const value = e.target.value;
              setCompanyName(value);
              validateField("companyName", value);
            }}
            onKeyPress={(e) => {
              // Prevent numbers from being entered
              if (/\d/.test(e.key)) {
                e.preventDefault();
              }
            }}
            placeholder="شرکت فناوری آوا گستر"
            required
          />
          {fieldErrors.companyName && (
            <p className="text-red-500 text-sm mt-1 text-right">{fieldErrors.companyName}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
            نام نماینده <span className="text-red-500">*</span>
          </label>
          <input
            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-sm sm:text-base ${
              fieldErrors.representativeName ? "border-red-500" : "border-gray-300"
            }`}
            value={representativeName}
            onChange={(e) => {
              const value = e.target.value;
              setRepresentativeName(value);
              validateField("representativeName", value);
            }}
            onKeyPress={(e) => {
              // Prevent numbers from being entered
              if (/\d/.test(e.key)) {
                e.preventDefault();
              }
            }}
            placeholder="محمد زمانی"
            required
          />
          {fieldErrors.representativeName && (
            <p className="text-red-500 text-sm mt-1 text-right">{fieldErrors.representativeName}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
            حوزه فعالیت <span className="text-red-500">*</span>
          </label>
          <input
            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-sm sm:text-base ${
              fieldErrors.fieldOfActivity ? "border-red-500" : "border-gray-300"
            }`}
            value={fieldOfActivity}
            onChange={(e) => {
              setFieldOfActivity(e.target.value);
              validateField("fieldOfActivity", e.target.value);
            }}
            placeholder="تولید محتوای دیجیتال"
            required
          />
          {fieldErrors.fieldOfActivity && (
            <p className="text-red-500 text-sm mt-1 text-right">{fieldErrors.fieldOfActivity}</p>
          )}
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
            آدرس <span className="text-red-500">*</span>
          </label>
          <textarea
            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition resize-none text-sm sm:text-base ${
              fieldErrors.address ? "border-red-500" : "border-gray-300"
            }`}
            value={address}
            onChange={(e) => {
              setAddress(e.target.value);
              validateField("address", e.target.value);
            }}
            placeholder="تهران، خیابان ولیعصر، پلاک 123"
            rows={3}
            required
          />
          {fieldErrors.address && (
            <p className="text-red-500 text-sm mt-1 text-right">{fieldErrors.address}</p>
          )}
        </div>
        </div>
      </div>
    );
  }

  // files form
  const filesForm = () => {
    return (
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-gray-700 mb-4 text-right">فایل‌ها</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
            آپلود فایل‌های مورد نیاز
          </label>
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 md:p-8 text-center hover:border-purple-500 transition-colors cursor-pointer"
          >
            <Upload className="w-8 h-8 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 text-gray-400" />
            <p className="text-sm sm:text-base text-gray-600 mb-2">
              فایل را اینجا بکشید یا برای انتخاب فایل کلیک کنید
            </p>
            <p className="text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">
              فرمت‌های مجاز: تصویر، ویدیو، PDF (حداکثر 50 MB)
            </p>
            <input
              type="file"
              id="file-upload"
              className="hidden"
              onChange={handleFileChange}
              multiple
              accept="image/*,video/*,.pdf"
            />
          <Button
            type="button"
            variant="outline"
              onClick={() => document.getElementById("file-upload")?.click()}
              className="text-sm sm:text-base py-2 sm:py-2.5 px-3 sm:px-4"
          >
              <Upload className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" /> انتخاب فایل
          </Button>
        </div>
              </div>

        {/* Uploaded files list */}
        {uploadedFiles.length > 0 && (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
              فایل‌های آپلود شده
            </label>
            {uploadedFiles.map((uploadedFile) => (
              <div
                key={uploadedFile.id}
                className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 rounded-lg border border-gray-200"
              >
                <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 flex-shrink-0" />
                <div className="flex-1 text-right min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-gray-800 truncate">{uploadedFile.file.name}</p>
                  <p className="text-xs text-gray-500">
                    {fileService.formatFileSize(uploadedFile.file.size)}
                  </p>
                </div>
                {uploadedFile.uploading ? (
                  <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 animate-spin flex-shrink-0" />
                ) : uploadedFile.url ? (
                  <span className="text-xs text-green-600 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-green-50 rounded flex-shrink-0">
                    آپلود شد
                  </span>
                ) : null}
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setUploadedFiles((prev) => prev.filter((f) => f.id !== uploadedFile.id));
                    setFilesUrls((prev) => prev.filter((url) => url !== uploadedFile.url));
                  }}
                  className="h-7 w-7 sm:h-8 sm:w-8 text-red-500 hover:text-red-700 hover:bg-red-50 flex-shrink-0"
                >
                  <X className="w-3 h-3 sm:w-4 sm:h-4" />
                </Button>
              </div>
            ))}
          </div>
              )}
      </div>
    );
  }

  // Check if current step is valid
  const isCurrentStepValid = () => {
    if (currentStep === "personal-info") {
      return name.trim() && family.trim() && nationalId.trim() && /^\d{10}$/.test(nationalId) &&
             mobile.trim() && isValidIranMobile(mobile) && password.trim() && password.length >= 6 &&
             confirmPassword === password;
    }
    if (currentStep === "company-info") {
      return companyName.trim() && representativeName.trim() && address.trim() && fieldOfActivity.trim();
    }
    if (currentStep === "files") {
      return true; // Files are optional in registration
    }
    return true;
  };

  // step indicator
  const stepIndicator = () => {
    const steps = [
      { key: "personal-info", label: "اطلاعات شخصی", icon: "👤" },
      { key: "company-info", label: "اطلاعات شرکت", icon: "🏢" },
      { key: "files", label: "فایل‌ها", icon: "📁" },
      { key: "otp", label: "کد تایید", icon: "🔐" },
      { key: "confirm", label: "تایید نهایی", icon: "✅" }
    ];

    return (
      <div className="flex items-center justify-center mb-6 sm:mb-8 overflow-x-auto pb-2">
        <div className="flex items-center space-x-2 sm:space-x-4 space-x-reverse min-w-max px-2">
          {steps.map((step, index) => {
            const isActive = currentStep === step.key;
            const isCompleted = steps.findIndex(s => s.key === currentStep) > index;
            const hasError = isActive && !isCurrentStepValid();
            
            return (
              <div key={step.key} className="flex items-center flex-shrink-0">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 transition-all duration-200 ${
                      hasError
                        ? "border-red-500 bg-red-500 text-white"
                        : isActive
                        ? "border-purple-500 bg-purple-500 text-white"
                        : isCompleted
                        ? "border-green-500 bg-green-500 text-white"
                        : "border-gray-300 bg-white text-gray-500"
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-medium">{index + 1}</span>
                  </div>
                  <div className="mt-1 hidden sm:block text-center min-w-[80px]">
                    <div className={`text-xs font-medium ${
                      hasError ? "text-red-600" : isActive ? "text-purple-600" : isCompleted ? "text-green-600" : "text-gray-500"
                    }`}>
                      {isActive ? step.label : null}
                    </div>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-4 sm:w-8 h-0.5 mx-1 sm:mx-2 flex-shrink-0 ${
                    isCompleted ? "bg-green-500" : "bg-gray-300"
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // navigation buttons
  const navigationButtons = () => {
    return (
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-0 mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200">
        <div className="flex items-center justify-center sm:justify-start w-full sm:w-auto">
          {currentStep !== "personal-info" && (
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={(e) => {
                e.preventDefault();
                prevStep();
              }}
              className="flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base w-full sm:w-auto"
            >
              قبلی
              <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
            </Button>
          )}
        </div>
        
        <div className="flex items-center justify-center sm:justify-end w-full sm:w-auto">
          {currentStep !== "confirm" ? (
            <Button
              type="button"
              variant="default"
              size="lg"
              onClick={(e) => {
                e.preventDefault();
                nextStep();
              }}
              disabled={!isCurrentStepValid() || sendingOtp || (currentStep === "otp" && !otp)}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base w-full sm:w-auto ${
                isCurrentStepValid() && !sendingOtp && (currentStep !== "otp" || otp)
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white" 
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {sendingOtp ? (
                <>
                  <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 animate-spin" />
                  در حال ارسال...
                </>
              ) : (
                <>
                  <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                  بعدی
                </>
              )}
            </Button>
          ) : (
            <Button
              type="submit"
              variant="default"
              size="lg"
              className="flex items-center justify-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-base bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold w-full sm:w-auto"
              disabled={loading}
            >
              {loading ? "در حال ثبت..." : "تایید و ثبت‌نام"}
            </Button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 w-full max-w-4xl mx-auto">
      <div className="text-center mb-6 sm:mb-8">
        {/* freenet text to redirect to home - gradient text*/}
        <Link href="/" className="text-xl sm:text-2xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">فری‌نت</Link>

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">ثبت‌نام تامین‌کنندگان</h1>
        <p className="text-sm sm:text-base text-gray-600">برای پیوستن به پلتفرم فری‌نت فرم زیر را تکمیل کنید</p>
      </div>

      {/* Step Indicator */}
      {stepIndicator()}

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6" dir="rtl">
        {/* Steps Content */}
        <div className="min-h-[300px] sm:min-h-[400px]">
          {currentStep === "personal-info" && personalInfoForm()}
          {currentStep === "company-info" && companyInfoForm()}
          {currentStep === "files" && filesForm()}
          {currentStep === "otp" && (
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-700 mb-4 text-right">کد تایید</h2>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
                <p className="text-xs sm:text-sm text-purple-800 text-center">
                  کد تایید به شماره {maskPhoneNumber(mobile)} ارسال شد
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  کد تایید <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-center text-xl sm:text-2xl tracking-widest"
                  placeholder="00000"
                  inputMode="numeric"
                  maxLength={5}
                  dir="ltr"
                  disabled={sendingOtp}
                  autoFocus
                />
              </div>

              <div className="mt-3 sm:mt-4 text-center sm:text-right">
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={sendingOtp || resendCooldown > 0}
                  className="text-xs sm:text-sm text-purple-600 hover:text-purple-700 disabled:text-gray-400"
                >
                  {resendCooldown > 0 ? (
                    `ارسال مجدد کد (${Math.floor(resendCooldown / 60)}:${String(resendCooldown % 60).padStart(2, '0')})`
                  ) : sendingOtp ? (
                    <>
                      <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1 animate-spin" />
                      در حال ارسال...
                    </>
                  ) : (
                    "ارسال مجدد کد"
                  )}
                </button>
              </div>
            </div>
          )}
          {currentStep === "confirm" && (
            <div className="text-center py-6 sm:py-12">
              <div className="text-4xl sm:text-6xl mb-3 sm:mb-4">✅</div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">آماده برای ثبت‌نام</h2>
              <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 px-2">لطفاً اطلاعات خود را بررسی کرده و روی دکمه تایید کلیک کنید</p>
              <div className="bg-gray-50 rounded-lg p-4 sm:p-6 text-right">
                <h3 className="font-semibold text-gray-800 mb-2 sm:mb-3 text-sm sm:text-base">خلاصه اطلاعات:</h3>
                <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-600">
                  <p><span className="font-medium">نام:</span> {name} {family}</p>
                  <p><span className="font-medium">شرکت:</span> {companyName}</p>
                  <p><span className="font-medium">موبایل:</span> {mobile}</p>
                  <p><span className="font-medium">آدرس:</span> {address}</p>
                  <p><span className="font-medium">فایل‌ها:</span> {filesUrls.filter(u => u.trim()).length} فایل</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Validation Message */}
        {!isCurrentStepValid() && currentStep !== "confirm" && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 sm:p-4 text-center">
            <p className="text-yellow-800 text-xs sm:text-sm">
              لطفاً تمام فیلدهای الزامی را تکمیل کنید تا بتوانید به مرحله بعد بروید
            </p>
          </div>
        )}

        {/* Navigation Buttons */}
        {navigationButtons()}
      </form>

      <p className="text-center text-xs sm:text-sm text-gray-600 mt-4 sm:mt-6">
        حساب دارید؟ {" "}
        <Link href="/login" className="text-purple-600 hover:text-purple-700 font-medium">ورود</Link>
      </p>
      
      {/* Toast component - with proper colors for success (green) and error (red) */}
      <Toaster theme="light" richColors className="toaster"/>
    </div>
  );
}



