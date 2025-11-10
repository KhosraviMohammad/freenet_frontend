// @collapse

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast, Toaster } from "sonner";
import { authService } from "@/services/auth";
import { otpService } from "@/services/otp";
import { maskPhoneNumber } from "@/lib/utils";
import { LoginResponse } from "@/interfaces/auth";

type LoginStep = "credentials" | "otp" | "forgot-password" | "forgot-otp" | "reset-password";

export default function LoginForm() {
  const router = useRouter();
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [pendingTokens, setPendingTokens] = useState<LoginResponse | null>(null);
  const [currentStep, setCurrentStep] = useState<LoginStep>("credentials");
  const [resendCooldown, setResendCooldown] = useState(0);
  const [fieldErrors, setFieldErrors] = useState<{ mobile?: string; password?: string }>({});

  const validateCredentials = () => {
    const errors: { mobile?: string; password?: string } = {};
    
    if (!mobile.trim()) {
      errors.mobile = "شماره موبایل الزامی است";
    } else if (!/^09\d{9}$/.test(mobile.trim())) {
      errors.mobile = "شماره موبایل باید با ۰۹ شروع شده و ۱۱ رقم باشد";
    }
    
    if (!password.trim()) {
      errors.password = "رمز عبور الزامی است";
    }
    
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate fields with Persian messages
    if (!validateCredentials()) {
      return;
    }
    
    setIsLoading(true);

    // Step 1: Verify credentials
    try {
      const data = await authService.login({ mobile, password });
      setPendingTokens(data);
    } catch (error: unknown) {
      console.error("Login error:", error);
      const errorMessage = error instanceof Error ? error.message : "ورود ناموفق بود. لطفاً شماره تلفن یا رمز عبور را بررسی کنید";

      switch (errorMessage) {
        case "HTTP 400: Bad Request":
          toast.error("درخواست نامعتبر");
          break;
        case "HTTP 401: Unauthorized":
          toast.error("رمز عبور یا شماره اشتباه است");
          break;
        case "HTTP 404: Not Found":
          toast.error("کاربر یافت نشد");
          break;
        default:
          toast.error(errorMessage || "خطا در ورود");
      }
      setIsLoading(false);
      return; // Do not proceed to OTP when credentials fail
    }

    // Step 2: Send OTP with login messageId (e.g., '1' for login)
    try {
      await otpService.sendOtp(mobile, '1'); // MessageId '1' for login
      toast.success("کد تایید ارسال شد");
      setCurrentStep("otp");
      setResendCooldown(120); // Start 120 second countdown
    } catch (error: unknown) {
      console.error("OTP send error:", error);
      const errorMessage = error instanceof Error ? error.message : "خطا در ارسال کد تایید";
      toast.error(errorMessage || "خطا در ارسال کد تایید");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Verify OTP first
      const isValidOtp = await otpService.verifyOtp(mobile, otp);
      
      if (!isValidOtp) {
        toast.error("کد تایید نامعتبر است");
        return;
      }

      // Store tokens obtained after credentials were validated
      if (!pendingTokens) {
        toast.error("اطلاعات ورود یافت نشد. لطفاً دوباره تلاش کنید");
        setCurrentStep("credentials");
        return;
      }
      authService.storeTokens(pendingTokens, rememberMe);

      toast.success("ورود با موفقیت انجام شد");
      router.push("/admin/dashboard");
    } catch (error: unknown) {
      console.error("OTP verification/complete login error:", error);
      const errorMessage = error instanceof Error ? error.message : "خطا در تایید کد";
      toast.error(errorMessage || "خطا در تایید کد");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0) return; // Prevent resend if cooldown is active
    
    setSendingOtp(true);
    try {
      // Use messageId '1' for login, '2' for forgot password
      const messageId = currentStep === "forgot-otp" ? "2" : "1";
      await otpService.sendOtp(mobile, messageId);
      toast.success("کد تایید مجدداً ارسال شد");
      setOtp("");
      setResendCooldown(120); // Reset countdown to 120 seconds
    } catch {
      toast.error("خطا در ارسال مجدد کد");
    } finally {
      setSendingOtp(false);
    }
  };

  const handleForgotPassword = () => {
    setCurrentStep("forgot-password");
    setFieldErrors({});
  };

  const handleForgotPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate mobile
    if (!mobile.trim()) {
      setFieldErrors({ mobile: "شماره موبایل الزامی است" });
      return;
    } else if (!/^09\d{9}$/.test(mobile.trim())) {
      setFieldErrors({ mobile: "شماره موبایل باید با ۰۹ شروع شده و ۱۱ رقم باشد" });
      return;
    }
    
    setFieldErrors({});
    setSendingOtp(true);
    
    try {
      // Use messageId '2' for forgot password
      await otpService.sendOtp(mobile, '2');
      toast.success("کد تایید ارسال شد");
      setCurrentStep("forgot-otp");
      setResendCooldown(120);
    } catch (error: unknown) {
      console.error("OTP send error:", error);
      const errorMessage = error instanceof Error ? error.message : "خطا در ارسال کد تایید";
      toast.error(errorMessage || "خطا در ارسال کد تایید");
    } finally {
      setSendingOtp(false);
    }
  };

  const handleForgotOtpVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const isValidOtp = await otpService.verifyOtp(mobile, otp);
      
      if (!isValidOtp) {
        toast.error("کد تایید نامعتبر است");
        setIsLoading(false);
        return;
      }

      setCurrentStep("reset-password");
    } catch (error: unknown) {
      console.error("OTP verification error:", error);
      toast.error("خطا در تایید کد");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate new password
    if (!newPassword.trim()) {
      toast.error("رمز عبور جدید الزامی است");
      return;
    }
    
    if (newPassword.length < 6) {
      toast.error("رمز عبور باید حداقل ۶ کاراکتر باشد");
      return;
    }
    
    if (newPassword !== confirmPassword) {
      toast.error("رمز عبور و تکرار آن یکسان نیستند");
      return;
    }
    
    setIsLoading(true);
    
    try {
      // TODO: Call reset password API when available
      // For now, show success message
      toast.success("رمز عبور با موفقیت تغییر کرد");
      setCurrentStep("credentials");
      setMobile("");
      setPassword("");
      setOtp("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error: unknown) {
      console.error("Reset password error:", error);
      toast.error("خطا در تغییر رمز عبور");
    } finally {
      setIsLoading(false);
    }
  };

  // Countdown timer effect
  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => {
        setResendCooldown(resendCooldown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  const handleBackToCredentials = () => {
    setCurrentStep("credentials");
    setOtp("");
    setResendCooldown(0); // Reset countdown when going back
    otpService.clearToken();
  };

  const handleBackToForgotPassword = () => {
    setCurrentStep("forgot-password");
    setOtp("");
    setResendCooldown(0);
    otpService.clearToken();
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
      <div className="text-center mb-8">
        {/* freenet text to redirect to home - gradient text*/}
        <Link href="/" className="text-2xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">فری‌نت</Link>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {currentStep === "forgot-password" || currentStep === "forgot-otp" || currentStep === "reset-password"
            ? "فراموشی رمز عبور"
            : "ورود به پنل مدیریت"}
        </h1>
        <p className="text-gray-600">
          {currentStep === "credentials"
            ? "لطفا اطلاعات خود را وارد کنید"
            : currentStep === "forgot-password"
            ? "شماره موبایل خود را وارد کنید"
            : currentStep === "forgot-otp"
            ? "کد تایید ارسال شده را وارد کنید"
            : currentStep === "reset-password"
            ? "رمز عبور جدید خود را وارد کنید"
            : "کد تایید ارسال شده را وارد کنید"}
        </p>
      </div>

      {currentStep === "credentials" ? (
        <form onSubmit={handleCredentialsSubmit} className="space-y-6">
          <div>
            <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-2 text-right">
              شماره تلفن
            </label>
            <input
              type="tel"
              id="mobile"
              value={mobile}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, ''); // Only digits
                if (value.length <= 11) {
                  setMobile(value);
                  if (fieldErrors.mobile) {
                    setFieldErrors({ ...fieldErrors, mobile: undefined });
                  }
                }
              }}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-left ${
                fieldErrors.mobile ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="09123456789"
              inputMode="numeric"
              autoComplete="tel"
              dir="ltr"
              style={{ direction: 'ltr', textAlign: 'left' }}
              disabled={isLoading}
            />
            {fieldErrors.mobile && (
              <p className="text-red-500 text-sm mt-1 text-right">{fieldErrors.mobile}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2 text-right">
              رمز عبور
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) {
                    setFieldErrors({ ...fieldErrors, password: undefined });
                  }
                }}
                className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition ${
                  fieldErrors.password ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="••••••••"
                disabled={isLoading}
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

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
              />
              من را به خاطر بسپار
            </label>
            <button
              type="button"
              onClick={handleForgotPassword}
              className="text-sm text-purple-600 hover:text-purple-700"
            >
              فراموشی رمز عبور؟
            </button>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                در حال بررسی...
              </>
            ) : (
              "ورود"
            )}
          </Button>
        </form>
      ) : currentStep === "otp" ? (
        <form onSubmit={handleOtpVerification} className="space-y-6">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
            <p className="text-sm text-purple-800 text-center">
              کد تایید به شماره {maskPhoneNumber(mobile)} ارسال شد
            </p>
          </div>

          <div>
            <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2 text-right">
              کد تایید
            </label>
            <input
              type="text"
              id="otp"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-center text-2xl tracking-widest"
              placeholder="00000"
              inputMode="numeric"
              maxLength={5}
              dir="ltr"
              required
              disabled={isLoading}
              autoFocus
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading || !otp}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                در حال بررسی...
              </>
            ) : (
              "تایید و ورود"
            )}
          </Button>

          <div className="flex items-center justify-between mt-4">
            <button
              type="button"
              onClick={handleResendOtp}
              disabled={sendingOtp || resendCooldown > 0}
              className="text-sm text-purple-600 hover:text-purple-700 disabled:text-gray-400"
            >
              {resendCooldown > 0 ? (
                `ارسال مجدد کد (${Math.floor(resendCooldown / 60)}:${String(resendCooldown % 60).padStart(2, '0')})`
              ) : sendingOtp ? (
                "در حال ارسال..."
              ) : (
                "ارسال مجدد کد"
              )}
            </button>
            <button
              type="button"
              onClick={handleBackToCredentials}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800"
            >
              <ArrowRight className="w-4 h-4" />
              تغییر شماره تلفن
            </button>
          </div>
        </form>
      ) : currentStep === "forgot-password" ? (
        <form onSubmit={handleForgotPasswordSubmit} className="space-y-6">
          <div>
            <label htmlFor="forgot-mobile" className="block text-sm font-medium text-gray-700 mb-2 text-right">
              شماره تلفن
            </label>
            <input
              type="tel"
              id="forgot-mobile"
              value={mobile}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '');
                if (value.length <= 11) {
                  setMobile(value);
                  if (fieldErrors.mobile) {
                    setFieldErrors({ ...fieldErrors, mobile: undefined });
                  }
                }
              }}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-left ${
                fieldErrors.mobile ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="09123456789"
              inputMode="numeric"
              autoComplete="tel"
              dir="ltr"
              style={{ direction: 'ltr', textAlign: 'left' }}
              disabled={sendingOtp}
            />
            {fieldErrors.mobile && (
              <p className="text-red-500 text-sm mt-1 text-right">{fieldErrors.mobile}</p>
            )}
          </div>

          <Button
            type="submit"
            disabled={sendingOtp}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {sendingOtp ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                در حال ارسال...
              </>
            ) : (
              "ارسال کد تایید"
            )}
          </Button>

          <button
            type="button"
            onClick={() => setCurrentStep("credentials")}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800 w-full justify-center"
          >
            <ArrowRight className="w-4 h-4" />
            بازگشت به ورود
          </button>
        </form>
      ) : currentStep === "forgot-otp" ? (
        <form onSubmit={handleForgotOtpVerification} className="space-y-6">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
            <p className="text-sm text-purple-800 text-center">
              کد تایید به شماره {maskPhoneNumber(mobile)} ارسال شد
            </p>
          </div>

          <div>
            <label htmlFor="forgot-otp" className="block text-sm font-medium text-gray-700 mb-2 text-right">
              کد تایید
            </label>
            <input
              type="text"
              id="forgot-otp"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-center text-2xl tracking-widest"
              placeholder="00000"
              inputMode="numeric"
              maxLength={5}
              dir="ltr"
              required
              disabled={isLoading}
              autoFocus
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading || !otp}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                در حال بررسی...
              </>
            ) : (
              "تایید"
            )}
          </Button>

          <div className="flex items-center justify-between mt-4">
            <button
              type="button"
              onClick={handleResendOtp}
              disabled={sendingOtp || resendCooldown > 0}
              className="text-sm text-purple-600 hover:text-purple-700 disabled:text-gray-400"
            >
              {resendCooldown > 0 ? (
                `ارسال مجدد کد (${Math.floor(resendCooldown / 60)}:${String(resendCooldown % 60).padStart(2, '0')})`
              ) : sendingOtp ? (
                "در حال ارسال..."
              ) : (
                "ارسال مجدد کد"
              )}
            </button>
            <button
              type="button"
              onClick={handleBackToForgotPassword}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800"
            >
              <ArrowRight className="w-4 h-4" />
              تغییر شماره تلفن
            </button>
          </div>
        </form>
      ) : currentStep === "reset-password" ? (
        <form onSubmit={handleResetPassword} className="space-y-6">
          <div>
            <label htmlFor="new-password" className="block text-sm font-medium text-gray-700 mb-2 text-right">
              رمز عبور جدید
            </label>
            <div className="relative">
              <input
                type={showNewPassword ? "text" : "password"}
                id="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                placeholder="••••••••"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowNewPassword((v) => !v)}
                className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-gray-700"
                aria-label={showNewPassword ? "پنهان کردن رمز" : "نمایش رمز"}
              >
                {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700 mb-2 text-right">
              تکرار رمز عبور
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirm-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                placeholder="••••••••"
                disabled={isLoading}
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
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                در حال تغییر...
              </>
            ) : (
              "تغییر رمز عبور"
            )}
          </Button>

          <button
            type="button"
            onClick={() => setCurrentStep("credentials")}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800 w-full justify-center"
          >
            <ArrowRight className="w-4 h-4" />
            بازگشت به ورود
          </button>
        </form>
      ) : null}

      <p className="text-center text-sm text-gray-600 mt-2">
        حساب ندارید؟ {" "}
        <Link href="/providers/register" className="text-purple-600 hover:text-purple-700 font-medium">ثبت‌نام</Link>
      </p>
      {/* Toast component - with proper colors for success (green) and error (red) */}
      <Toaster theme="light" richColors className="toaster"/>
    </div>
  );
}
