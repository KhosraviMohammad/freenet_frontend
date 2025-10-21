// @collapse

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast, Toaster } from "sonner";

interface LoginResponse {
  access_token: string;
  refresh_token: string;
}

export default function LoginForm() {
  const router = useRouter();
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("https://freenetstaging.lotustel.ir/api/user-management/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobile,
          password,
        }),
      });

      if (response.ok) {
        const data: LoginResponse = await response.json();
        
        // Store tokens
        if (rememberMe) {
          localStorage.setItem("access_token", data.access_token);
          localStorage.setItem("refresh_token", data.refresh_token);
          localStorage.setItem("isAuthenticated", "true");
        } else {
          sessionStorage.setItem("access_token", data.access_token);
          sessionStorage.setItem("refresh_token", data.refresh_token);
          sessionStorage.setItem("isAuthenticated", "true");
        }

        toast.success("ورود با موفقیت انجام شد");
        router.push("/admin/dashboard");
      } else {
        const errorData = await response.json();
        
        switch (response.status) {
          case 400:
            toast.error("درخواست نامعتبر");
            break;
          case 401:
            toast.error("اطلاعات کاربری اشتباه است");
            break;
          case 404:
            toast.error("کاربر یافت نشد");
            break;
          default:
            toast.error("خطا در ورود");
        }
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("خطا در اتصال به سرور");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
      <div className="text-center mb-8">
 
        {/* freenet text to redirect to home - gradient text*/}
        <Link href="/" className="text-2xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">فری‌نت</Link>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">ورود به پنل مدیریت</h1>
        <p className="text-gray-600">لطفا اطلاعات خود را وارد کنید</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-6">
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
            disabled={isLoading}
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
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              در حال ورود...
            </>
          ) : (
            "ورود"
          )}
        </Button>
      </form>

      <p className="text-center text-sm text-gray-600 mt-2">
        حساب ندارید؟ {" "}
        <Link href="#" className="text-purple-600 hover:text-purple-700 font-medium">ثبت‌نام</Link>
      </p>
      {/* Toast component - with proper colors for success (green) and error (red) */}
      <Toaster theme="light" richColors className="toaster"/>
    </div>
  );
}
