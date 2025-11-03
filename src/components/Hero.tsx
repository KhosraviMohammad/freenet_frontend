"use client";

import { Button } from "@/components/ui/button";
import { Play, Zap, LayoutDashboard, UserCircle } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { authService } from "@/services/auth";

export default function Hero() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setIsAuthenticated(authService.isAuthenticated());
    
    const checkAuth = () => {
      setIsAuthenticated(authService.isAuthenticated());
    };
    
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'isAuthenticated') {
        checkAuth();
      }
    };
    
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', checkAuth);
    const interval = setInterval(checkAuth, 1000);
    
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', checkAuth);
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-6">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-medium">راهکار نوآورانه لوتوس‌تل</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent leading-tight">
            فری‌نت ... هر تعامل، یک اینترنت هدیه!
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            راهکار نوآورانه تبلیغاتی از لوتوس‌تل - دریافت اینترنت رایگان در ازای تعامل با تبلیغات هدفمند
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {isAuthenticated ? (
              <>
                <Link href="/admin/dashboard">
                  <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all">
                    <LayoutDashboard className="w-5 h-5 ml-2" />
                    پنل کاربری
                  </Button>
                </Link>
                <Link href="/admin/profile">
                  <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2">
                    <UserCircle className="w-5 h-5 ml-2" />
                    پروفایل من
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all">
                    <Play className="w-5 h-5 ml-2" />
                    ورود به حساب کاربری
                  </Button>
                </Link>
                <Link href="/about">
                  <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2">
                    درباره فری‌نت
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
