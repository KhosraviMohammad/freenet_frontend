// @collapse

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast, Toaster } from "sonner";
import { authService } from "@/services/auth";
import { otpService } from "@/services/otp";

type LoginStep = "credentials" | "otp";

export default function LoginForm() {
  const router = useRouter();
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [currentStep, setCurrentStep] = useState<LoginStep>("credentials");

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendingOtp(true);

    try {
      // Send OTP
      await otpService.sendOtp(mobile);
      toast.success("کد تایید ارسال شد");
      setCurrentStep("otp");
    } catch (error: unknown) {
      console.error("OTP send error:", error);
      const errorMessage = error instanceof Error ? error.message : "خطا در ارسال کد تایید";
      toast.error(errorMessage);
    } finally {
      setSendingOtp(false);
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

      // Complete login
      const data = await authService.login({ mobile, password });
      
      // Store tokens
      authService.storeTokens(data, rememberMe);

      toast.success("ورود با موفقیت انجام شد");
      router.push("/admin/dashboard");
    } catch (error: unknown) {
      console.error("Login error:", error);
      
      const errorMessage = error instanceof Error ? error.message : "خطا در ورود";
      
      if (errorMessage) {
        switch (errorMessage) {
          case "HTTP 400: Bad Request":
            toast.error("درخواست نامعتبر");
            break;
          case "HTTP 401: Unauthorized":
            toast.error("اطلاعات کاربری اشتباه است");
            break;
          case "HTTP 404: Not Found":
            toast.error("کاربر یافت نشد");
            break;
          default:
            toast.error(errorMessage || "خطا در ورود");
        }
      } else {
        toast.error("خطا در اتصال به سرور");
      }
    } finally {
      setIsLoading(false);
    }
  };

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

  const handleBackToCredentials = () => {
    setCurrentStep("credentials");
    setOtp("");
    otpService.clearToken();
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
      <div className="text-center mb-8">
        {/* freenet text to redirect to home - gradient text*/}
        <Link href="/" className="text-2xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">فری‌نت</Link>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">ورود به پنل مدیریت</h1>
        <p className="text-gray-600">
          {currentStep === "credentials" ? "لطفا اطلاعات خود را وارد کنید" : "کد تایید ارسال شده را وارد کنید"}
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
              onChange={(e) => setMobile(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              placeholder="09123456789"
              inputMode="numeric"
              autoComplete="tel"
              dir="ltr"
              required
              disabled={sendingOtp}
            />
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
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                placeholder="••••••••"
                required
                disabled={sendingOtp}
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
            <Link href="#" className="text-sm text-purple-600 hover:text-purple-700">
              فراموشی رمز عبور؟
            </Link>
          </div>

          <Button
            type="submit"
            disabled={sendingOtp}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {sendingOtp ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                در حال ارسال کد...
              </>
            ) : (
              "ارسال کد تایید"
            )}
          </Button>
        </form>
      ) : (
        <form onSubmit={handleOtpVerification} className="space-y-6">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
            <p className="text-sm text-purple-800 text-center">
              کد تایید به شماره {mobile} ارسال شد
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
              disabled={sendingOtp}
              className="text-sm text-purple-600 hover:text-purple-700 disabled:text-gray-400"
            >
              ارسال مجدد کد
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
      )}

      <p className="text-center text-sm text-gray-600 mt-2">
        حساب ندارید؟ {" "}
        <Link href="/providers/register" className="text-purple-600 hover:text-purple-700 font-medium">ثبت‌نام</Link>
      </p>
      {/* Toast component - with proper colors for success (green) and error (red) */}
      <Toaster theme="light" richColors className="toaster"/>
    </div>
  );
}
