"use client";

import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";
import { authService } from "@/services/auth";
import { userService } from "@/services/users";
import { usePermissions } from "@/hooks/usePermissions";
import { PERMISSIONS } from "@/constants/permissions";
import { toast } from "sonner";
import {
  LayoutDashboard,
  Users,
  LogOut,
  Calculator,
  Scale,
  ClipboardList,
  Image,
  Flag,
  Bell,
  Coins,
  Activity,
  BarChart3,
  Gift,
  Wallet,
  Shield,
  UserCircle,
  ArrowLeftRight,
  Key,
  Building,
} from "lucide-react";

export default function AdminSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isImpersonating, setIsImpersonating] = useState(false);
  const { hasPermission, permissions } = usePermissions();

  // Debug permissions on mount and when they change
  useEffect(() => {
    console.log('🔐 Sidebar Permissions:', permissions);
    console.log('✅ Has view_all_users?', hasPermission(PERMISSIONS.USER_MANAGEMENT.VIEW_ALL_USERS));
    
    // Check storage directly
    const stored = localStorage.getItem('user_permissions') || sessionStorage.getItem('user_permissions');
    console.log('💾 Stored permissions:', stored);
    
    // Check authService directly
    console.log('🔑 AuthService permissions:', authService.getPermissions());
  }, [permissions, hasPermission]);

  useEffect(() => {
    setIsImpersonating(authService.isImpersonating());
    
    const checkImpersonating = () => {
      setIsImpersonating(authService.isImpersonating());
    };
    
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'isImpersonating') {
        checkImpersonating();
      }
    };
    
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', checkImpersonating);
    
    // Poll for changes
    const interval = setInterval(checkImpersonating, 1000);
    
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', checkImpersonating);
      clearInterval(interval);
    };
  }, []);

  const handleLogout = async () => {
    try {
      // Attempt server-side logout via user service
      await userService.logout();
    } catch {
      // no-op
    } finally {
      // Always clear client tokens/session flags
      authService.logout();
      router.replace("/login");
    }
  };

  const handleSwitchBackToAdmin = () => {
    try {
      authService.switchBackToAdmin();
      setIsImpersonating(false);
      toast.success('بازگشت به حساب ادمین موفقیت آمیز بود');
      router.push('/admin/dashboard');
    } catch (error) {
      console.error('Switch back error:', error);
      toast.error('خطا در بازگشت به حساب ادمین');
    }
  };

  const handleFormBuilderClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const tokens = authService.getStoredTokens();
    const token = tokens?.access_token;
    if (!token) {
      toast.error('لطفا ابتدا وارد سیستم شوید');
      return;
    }
    const formBuilderUrl = `https://freenetstaging.lotustel.ir/form-builder/auth/handoff?token=${token}`;
    window.open(formBuilderUrl, '_blank');
  };

  return (
    <aside className="w-64 bg-white shadow-lg hidden md:flex md:flex-col md:h-screen md:sticky md:top-0">
      <div className="p-6 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <Link
          href="/"
          className="block mb-4 cursor-pointer group"
        >
          <div className="flex items-center justify-center gap-3 bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl px-4 py-3 transition-all duration-300 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shadow-inner">
              <span className="text-white text-lg font-extrabold">ف</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-white via-red-100 to-red-50 bg-clip-text text-transparent">
              فری‌نت
            </span>
          </div>
        </Link>
        <h2 className="text-xl font-bold text-center">پنل مدیریت</h2>
        <p className="text-center text-white/80 text-xs mt-1">مدیریت سیستم</p>
        <div className="mt-4 h-px bg-white/20 rounded-full" />
      </div>

      <nav className="p-4 flex-1 overflow-y-auto">
        <ul className="space-y-1">
          {/* Dashboard - Always visible */}
          <li>
            <Link
              href="/admin/dashboard"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/dashboard"
                  ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                  : "text-black hover:bg-red-100 hover:translate-x-1"
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>داشبورد</span>
            </Link>
          </li>

          {/* Profile - Always visible */}
          <li>
            <Link
              href="/admin/profile"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/profile"
                  ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                  : "text-black hover:bg-red-100 hover:translate-x-1"
              }`}
            >
              <UserCircle className="w-5 h-5" />
              <span>پروفایل من</span>
            </Link>
          </li>

          {/* Only show services section if user has any permissions */}
          {permissions.length > 0 && (
            <>
              <li className="pt-2">
                <div className="px-4 py-2 text-xs font-semibold text-red-500">سرویس‌ها</div>
              </li>

              {/* Users - Requires view_all_users permission */}
              {hasPermission(PERMISSIONS.USER_MANAGEMENT.VIEW_ALL_USERS) && (
                <li>
                  <Link
                    href="/admin/users"
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      pathname === "/admin/users"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    <Users className="w-5 h-5" />
                    <span>کاربران</span>
                  </Link>
                </li>
              )}

              {/* Roles - Requires get_role_list permission */}
              {hasPermission(PERMISSIONS.ROLE_MANAGEMENT.GET_ROLE_LIST) && (
                <li>
                  <Link
                    href="/admin/roles"
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      pathname === "/admin/roles"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    <Shield className="w-5 h-5" />
                    <span>نقش‌ها</span>
                  </Link>
                </li>
              )}

              {/* Permissions - Requires get_permission_list permission */}
              {hasPermission(PERMISSIONS.PERMISSION_MANAGEMENT.GET_PERMISSION_LIST) && (
                <li>
                  <Link
                    href="/admin/permissions"
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      pathname === "/admin/permissions"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    <Key className="w-5 h-5" />
                    <span>دسترسی‌ها</span>
                  </Link>
                </li>
              )}

              {/* Groups - Requires view_groups permission */}
              {hasPermission(PERMISSIONS.GROUP_MANAGEMENT.VIEW_GROUPS) && (
                <li>
                  <Link
                    href="/admin/groups"
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      pathname === "/admin/groups"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    <Users className="w-5 h-5" />
                    <span>گروه‌ها</span>
                  </Link>
                </li>
              )}

              {/* Providers - Requires view_providers permission */}
              {hasPermission(PERMISSIONS.PROVIDER_MANAGEMENT.VIEW_PROVIDERS) && (
                <li>
                  <Link
                    href="/admin/providers"
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      pathname === "/admin/providers"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    <Building className="w-5 h-5" />
                    <span>تامین کنندگان</span>
                  </Link>
                </li>
              )}

              {/* Accounting - Only show if user has any permissions (specific permission can be added later) */}
              {permissions.length > 0 && (
                <li>
                  <Link
                    href="/admin/accounting"
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      pathname === "/admin/accounting"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    <Calculator className="w-5 h-5" />
                    <span>حسابداری</span>
                  </Link>
                </li>
              )}

              {/* Balance - Only show if user has any permissions (specific permission can be added later) */}
              {permissions.length > 0 && (
                <li>
                  <Link
                    href="/admin/balance"
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      pathname === "/admin/balance"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    <Scale className="w-5 h-5" />
                    <span>تراز</span>
                  </Link>
                </li>
              )}

              {/* Form Builder - Only show if user has any permissions (specific permission can be added later) */}
              {permissions.length > 0 && (
                <li>
                  <button
                    onClick={handleFormBuilderClick}
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all w-full text-left ${
                      pathname === "/admin/form-builder"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    <ClipboardList className="w-5 h-5" />
                    <span>سازنده فرم</span>
                  </button>
                </li>
              )}

              {/* Media - Only show if user has any permissions (specific permission can be added later) */}
              {permissions.length > 0 && (
                <li>
                  <Link
                    href="/admin/media"
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      pathname === "/admin/media"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    {/* eslint-disable-next-line jsx-a11y/alt-text */}
                    <Image className="w-5 h-5" />
                    <span>رسانه</span>
                  </Link>
                </li>
              )}

              {/* Mission - Requires get_missions permission */}
              {hasPermission(PERMISSIONS.MISSION_MANAGEMENT.GET_MISSIONS) && (
                <li>
                  <Link
                    href="/admin/mission"
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      pathname === "/admin/mission"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    <Flag className="w-5 h-5" />
                    <span>ماموریت</span>
                  </Link>
                </li>
              )}

              {/* Notification - Only show if user has any permissions (specific permission can be added later) */}
              {permissions.length > 0 && (
                <li>
                  <Link
                    href="/admin/notification"
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      pathname === "/admin/notification"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    <Bell className="w-5 h-5" />
                    <span>اعلان</span>
                  </Link>
                </li>
              )}

              {/* Points - Only show if user has any permissions (specific permission can be added later) */}
              {permissions.length > 0 && (
                <li>
                  <Link
                    href="/admin/points"
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      pathname === "/admin/points"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    <Coins className="w-5 h-5" />
                    <span>امتیازات</span>
                  </Link>
                </li>
              )}

              {/* Point (User Points) - Only show if user has any permissions (specific permission can be added later) */}
              {permissions.length > 0 && (
                <li>
                  <Link
                    href="/admin/point"
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      pathname === "/admin/point"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    <Coins className="w-5 h-5" />
                    <span>امتیازات کاربران</span>
                  </Link>
                </li>
              )}

              {/* Process - Only show if user has any permissions (specific permission can be added later) */}
              {permissions.length > 0 && (
                <li>
                  <Link
                    href="/admin/process"
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      pathname === "/admin/process"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    <Activity className="w-5 h-5" />
                    <span>فرایند</span>
                  </Link>
                </li>
              )}

              {/* Report - Only show if user has any permissions (specific permission can be added later) */}
              {permissions.length > 0 && (
                <li>
                  <Link
                    href="/admin/report"
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      pathname === "/admin/report"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    <BarChart3 className="w-5 h-5" />
                    <span>گزارش</span>
                  </Link>
                </li>
              )}

              {/* Reward - Only show if user has any permissions (specific permission can be added later) */}
              {permissions.length > 0 && (
                <li>
                  <Link
                    href="/admin/reward"
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      pathname === "/admin/reward"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    <Gift className="w-5 h-5" />
                    <span>پاداش</span>
                  </Link>
                </li>
              )}

              {/* Wallet - Only show if user has any permissions (specific permission can be added later) */}
              {permissions.length > 0 && (
                <li>
                  <Link
                    href="/admin/wallet"
                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      pathname === "/admin/wallet"
                        ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                        : "text-black hover:bg-red-100 hover:translate-x-1"
                    }`}
                  >
                    <Wallet className="w-5 h-5" />
                    <span>کیف پول</span>
                  </Link>
                </li>
              )}
            </>
          )}
        </ul>
      </nav>

      <div className="p-4 border-t bg-red-50 space-y-2">
        {isImpersonating && (
          <button
            onClick={handleSwitchBackToAdmin}
            className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white transition-all duration-300 w-full shadow-md hover:shadow-lg"
          >
            <ArrowLeftRight className="w-5 h-5" />
            <span>بازگشت به ادمین</span>
          </button>
        )}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors w-full"
        >
          <LogOut className="w-5 h-5" />
          <span>خروج</span>
        </button>
      </div>
    </aside>
  );
}
