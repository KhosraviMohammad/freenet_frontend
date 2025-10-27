"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Plus, X, Eye, EyeOff, ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { useRouter } from "next/navigation";
import { providerService } from "@/services/providers";
import { otpService } from "@/services/otp";

type Step = "personal-info" | "company-info" | "files" | "otp" | "confirm";

function isValidIranMobile(mobile: string): boolean {
  return /^09\d{9}$/.test(mobile);
}

// function parseUrls(input: string): string[] {
//   const parts = input
//     .split(/\n|,/) // split by newline or comma
//     .map((s) => s.trim())
//     .filter(Boolean);
//   return parts;
// }

function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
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
  const [filesUrls, setFilesUrls] = useState<string[]>([""]);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // steps
  const [currentStep, setCurrentStep] = useState<Step>("personal-info");
  const [otpSent, setOtpSent] = useState(false);

  // Auto-send OTP when entering OTP step
  useEffect(() => {
    if (currentStep === "otp" && !otpSent) {
      const sendOtpOnMount = async () => {
        setSendingOtp(true);
        try {
          await otpService.sendOtp(mobile);
          toast.success("کد تایید ارسال شد");
          setOtpSent(true);
        } catch (error) {
          console.error("Error sending OTP:", error);
          toast.error("خطا در ارسال کد تایید", {
            description: "لطفاً دوباره تلاش کنید",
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

  async function nextStep() {
    // Validate current step before proceeding
    if (currentStep === "personal-info") {
      const personalErrors = [];
      if (!name.trim()) personalErrors.push("نام الزامی است");
      if (!family.trim()) personalErrors.push("نام خانوادگی الزامی است");
      if (!nationalId.trim()) personalErrors.push("کد ملی الزامی است");
      else if (!/^\d{10}$/.test(nationalId)) personalErrors.push("کد ملی باید ۱۰ رقم باشد");
      if (!mobile.trim()) personalErrors.push("شماره موبایل الزامی است");
      else if (!isValidIranMobile(mobile)) personalErrors.push("شماره موبایل باید با ۰۹ شروع شده و ۱۱ رقم باشد");
      if (!password.trim()) personalErrors.push("رمز عبور الزامی است");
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
      if (!representativeName.trim()) companyErrors.push("نام نماینده الزامی است");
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
      const validFilesUrl = filesUrls.filter((u) => u.trim().length > 0);
      if (validFilesUrl.length > 0) {
        const invalid = validFilesUrl.find((u) => !isValidUrl(u));
        if (invalid) {
          toast.error("خطا در فایل‌ها", {
            description: "لطفاً آدرس‌های معتبر وارد کنید",
            duration: 4000,
          });
          return;
        }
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
        return "company-info";
      }
      if (prev === "otp") {
        setOtpSent(false); // Reset OTP sent when going back from OTP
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
    } catch (_error) {
      toast.error("خطا در بررسی کد تایید");
    } finally {
      setSendingOtp(false);
    }
  };

  // Handle resend OTP
  const handleResendOtp = async () => {
    setSendingOtp(true);
    try {
      await otpService.sendOtp(mobile);
      toast.success("کد تایید مجدداً ارسال شد");
      setOtp("");
    } catch (_error) {
      toast.error("خطا در ارسال مجدد کد");
    } finally {
      setSendingOtp(false);
    }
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
        break;
      case "family":
        if (!value.trim()) error = "نام خانوادگی الزامی است";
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
        } else if (value.length < 6) {
          error = "رمز عبور باید حداقل ۶ کاراکتر باشد";
        }
        break;
      case "confirmPassword":
        if (value !== password) {
          error = "تکرار رمز عبور با رمز عبور مطابقت ندارد";
        }
        break;
      case "companyName":
        if (!value.trim()) error = "نام شرکت الزامی است";
        break;
      case "representativeName":
        if (!value.trim()) error = "نام نماینده الزامی است";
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
    }
    if (!family.trim()) {
      errors.push("نام خانوادگی الزامی است");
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
    }
    if (!representativeName.trim()) {
      errors.push("نام نماینده الزامی است");
    }
    if (!address.trim()) {
      errors.push("آدرس الزامی است");
    }
    if (!fieldOfActivity.trim()) {
      errors.push("حوزه فعالیت الزامی است");
    }

    // Files validation
    const validFilesUrl = filesUrls.filter((u) => u.trim().length > 0);
    if (validFilesUrl.length > 0) {
      const invalid = validFilesUrl.find((u) => !isValidUrl(u));
      if (invalid) {
        errors.push("لطفاً آدرس‌های معتبر وارد کنید");
      }
    }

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
      setFilesUrls([""]);
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (err: unknown) {
      console.error("Registration error:", err);
      
      // Convert common API errors to Persian and show toast
      let persianError = "خطا در ثبت‌نام";
      if (err instanceof Error) {
        const errorMessage = err.message;
        if (errorMessage?.includes("already exists")) {
          persianError = "این شماره موبایل قبلاً ثبت شده است";
        } else if (errorMessage?.includes("invalid")) {
          persianError = "اطلاعات وارد شده نامعتبر است";
        } else if (errorMessage?.includes("network")) {
          persianError = "خطا در اتصال به سرور";
        } else if (errorMessage?.includes("mobile")) {
          persianError = "شماره موبایل نامعتبر است";
        } else if (errorMessage?.includes("password")) {
          persianError = "رمز عبور نامعتبر است";
        } else if (errorMessage?.includes("company")) {
          persianError = "اطلاعات شرکت نامعتبر است";
        } else {
          persianError = errorMessage;
        }
      }
      
      toast.error("خطا در ثبت‌نام", {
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
        <h2 className="text-xl font-bold text-gray-700 mb-4 text-right">اطلاعات شخصی</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
              نام
            </label>
            <input
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition ${
                fieldErrors.name ? "border-red-500" : "border-gray-300"
              }`}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                validateField("name", e.target.value);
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
              نام‌خانوادگی
            </label>
            <input
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition ${
                fieldErrors.family ? "border-red-500" : "border-gray-300"
              }`}
              value={family}
              onChange={(e) => {
                setFamily(e.target.value);
                validateField("family", e.target.value);
              }}
              placeholder="نام‌خانوادگی"
            />
            {fieldErrors.family && (
              <p className="text-red-500 text-sm mt-1 text-right">{fieldErrors.family}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
              کدملی
            </label>
            <input
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition ${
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
              موبایل
            </label>
            <input
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition ${
                fieldErrors.mobile ? "border-red-500" : "border-gray-300"
              }`}
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value);
                validateField("mobile", e.target.value);
              }}
              placeholder="09123456789"
              inputMode="numeric"
              dir="ltr"
              required
            />
            {fieldErrors.mobile && (
              <p className="text-red-500 text-sm mt-1 text-right">{fieldErrors.mobile}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
              رمز عبور
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition ${
                  fieldErrors.password ? "border-red-500" : "border-gray-300"
                }`}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  validateField("password", e.target.value);
                }}
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-gray-700"
                aria-label={showPassword ? "پنهان کردن رمز" : "نمایش رمز"}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {fieldErrors.password && (
              <p className="text-red-500 text-sm mt-1 text-right">{fieldErrors.password}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
              تکرار رمز عبور
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition ${
                  fieldErrors.confirmPassword ? "border-red-500" : "border-gray-300"
                }`}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  validateField("confirmPassword", e.target.value);
                }}
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((v) => !v)}
                className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-gray-700"
                aria-label={showConfirmPassword ? "پنهان کردن رمز" : "نمایش رمز"}
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <h2 className="text-xl font-bold text-gray-700 mb-4 text-right">اطلاعات شرکت</h2>
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
            نام شرکت
          </label>
          <input
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition ${
              fieldErrors.companyName ? "border-red-500" : "border-gray-300"
            }`}
            value={companyName}
            onChange={(e) => {
              setCompanyName(e.target.value);
              validateField("companyName", e.target.value);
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
            نام نماینده
          </label>
          <input
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition ${
              fieldErrors.representativeName ? "border-red-500" : "border-gray-300"
            }`}
            value={representativeName}
            onChange={(e) => {
              setRepresentativeName(e.target.value);
              validateField("representativeName", e.target.value);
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
            حوزه فعالیت
          </label>
          <input
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition ${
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
            آدرس
          </label>
          <textarea
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition resize-none ${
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
    );
  }

  // files form
  const filesForm = () => {
    return (
      <div>
        <h2 className="text-xl font-bold text-gray-700 mb-4 text-right">فایل‌ها</h2>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700 text-right">
            پیوندهای فایل‌ها
          </label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setFilesUrls((prev) => [...prev, ""])}
            className="h-8 px-2"
          >
            <Plus className="w-4 h-4 mr-1" /> افزودن لینک
          </Button>
        </div>
        {filesUrls.map((url, idx) => {
          const isInvalidUrl = url.trim() && !isValidUrl(url);
          return (
            <div key={idx} className="flex items-center gap-2 mb-2">
              <div className="flex-1">
                <input
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition ${
                    isInvalidUrl ? "border-red-500" : "border-gray-300"
                  }`}
                  value={url}
                  onChange={(e) => {
                    const v = e.target.value;
                    setFilesUrls((prev) => prev.map((u, i) => (i === idx ? v : u)));
                  }}
                  placeholder={`https://example.com/file${idx + 1}.pdf`}
                />
                {isInvalidUrl && (
                  <p className="text-red-500 text-sm mt-1 text-right">آدرس نامعتبر است</p>
                )}
              </div>
              {filesUrls.length > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => setFilesUrls((prev) => prev.filter((_, i) => i !== idx))}
                  className="h-12 w-12"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
          );
        })}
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
      const validFilesUrl = filesUrls.filter((u) => u.trim().length > 0);
      return validFilesUrl.length === 0 || validFilesUrl.every(u => isValidUrl(u));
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
      <div className="flex items-center justify-center mb-8">
        <div className="flex items-center space-x-4 space-x-reverse">
          {steps.map((step, index) => {
            const isActive = currentStep === step.key;
            const isCompleted = steps.findIndex(s => s.key === currentStep) > index;
            const hasError = isActive && !isCurrentStepValid();
            
            return (
              <div key={step.key} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                    hasError
                      ? "border-red-500 bg-red-500 text-white"
                      : isActive
                      ? "border-purple-500 bg-purple-500 text-white"
                      : isCompleted
                      ? "border-green-500 bg-green-500 text-white"
                      : "border-gray-300 bg-white text-gray-500"
                  }`}
                >
                  <span className="text-sm font-medium">{index + 1}</span>
                </div>
                <div className="mr-3 text-right">
                  <div className={`text-sm font-medium ${
                    hasError ? "text-red-600" : isActive ? "text-purple-600" : isCompleted ? "text-green-600" : "text-gray-500"
                  }`}>
                    {step.label}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-8 h-0.5 mx-2 ${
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
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
        <div className="flex items-center space-x-3 space-x-reverse">
          {currentStep !== "personal-info" && (
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={(e) => {
                e.preventDefault();
                prevStep();
              }}
              className="flex items-center gap-2 px-6 py-3"
            >
              قبلی
              <ArrowRight className="w-4 h-4" />
            </Button>
          )}
        </div>
        
        <div className="flex items-center space-x-3 space-x-reverse">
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
              className={`flex items-center gap-2 px-6 py-3 ${
                isCurrentStepValid() && !sendingOtp && (currentStep !== "otp" || otp)
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white" 
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {sendingOtp ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  در حال ارسال...
                </>
              ) : (
                <>
                  <ArrowLeft className="w-4 h-4" />
                  بعدی
                </>
              )}
            </Button>
          ) : (
            <Button
              type="submit"
              variant="default"
              size="lg"
              className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold"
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
    <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-4xl">
      <div className="text-center mb-8">
        {/* freenet text to redirect to home - gradient text*/}
        <Link href="/" className="text-2xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">فری‌نت</Link>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">ثبت‌نام تامین‌کنندگان</h1>
        <p className="text-gray-600">برای پیوستن به پلتفرم فری‌نت فرم زیر را تکمیل کنید</p>
      </div>

      {/* Step Indicator */}
      {stepIndicator()}

      <form onSubmit={handleSubmit} className="space-y-6" dir="rtl">
        {/* Steps Content */}
        <div className="min-h-[400px]">
          {currentStep === "personal-info" && personalInfoForm()}
          {currentStep === "company-info" && companyInfoForm()}
          {currentStep === "files" && filesForm()}
          {currentStep === "otp" && (
            <div>
              <h2 className="text-xl font-bold text-gray-700 mb-4 text-right">کد تایید</h2>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-purple-800 text-center">
                  کد تایید به شماره {mobile} ارسال شد
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  کد تایید
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-center text-2xl tracking-widest"
                  placeholder="00000"
                  inputMode="numeric"
                  maxLength={5}
                  dir="ltr"
                  disabled={sendingOtp}
                  autoFocus
                />
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={sendingOtp}
                  className="text-sm text-purple-600 hover:text-purple-700 disabled:text-gray-400"
                >
                  {sendingOtp ? (
                    <>
                      <Loader2 className="w-4 h-4 inline mr-1 animate-spin" />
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
            <div className="text-center py-12">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">آماده برای ثبت‌نام</h2>
              <p className="text-gray-600 mb-6">لطفاً اطلاعات خود را بررسی کرده و روی دکمه تایید کلیک کنید</p>
              <div className="bg-gray-50 rounded-lg p-6 text-right">
                <h3 className="font-semibold text-gray-800 mb-3">خلاصه اطلاعات:</h3>
                <div className="space-y-2 text-sm text-gray-600">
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
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
            <p className="text-yellow-800 text-sm">
              لطفاً تمام فیلدهای الزامی را تکمیل کنید تا بتوانید به مرحله بعد بروید
            </p>
          </div>
        )}

        {/* Navigation Buttons */}
        {navigationButtons()}
      </form>

      <p className="text-center text-sm text-gray-600 mt-6">
        حساب دارید؟ {" "}
        <Link href="/login" className="text-purple-600 hover:text-purple-700 font-medium">ورود</Link>
      </p>
      
      {/* Toast component - with proper colors for success (green) and error (red) */}
      <Toaster theme="light" richColors className="toaster"/>
    </div>
  );
}



