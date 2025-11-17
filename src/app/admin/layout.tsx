"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import AdminSidebar from "@/components/AdminSidebar";
import { Menu, LogOut, ArrowLeftRight } from "lucide-react";
import { usePermissions } from "@/hooks/usePermissions";
import { PERMISSIONS } from "@/constants/permissions";
import { authService } from "@/services/auth";
import { userService } from "@/services/users";
import { toast } from "sonner";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isImpersonating, setIsImpersonating] = useState(false);
  const { hasPermission, permissions } = usePermissions();

  useEffect(() => {
    const authStatus = localStorage.getItem("isAuthenticated");
    if (authStatus === "true") {
      setIsAuthenticated(true);
    } else {
      router.push("/login");
    }
  }, [router]);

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
    
    const interval = setInterval(checkImpersonating, 1000);
    
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', checkImpersonating);
      clearInterval(interval);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await userService.logout();
    } catch {
      // no-op
    } finally {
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

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-red-50 sm:bg-red-50 flex">
      <AdminSidebar />
      <main className="flex-1 p-2 sm:p-4 md:p-6 lg:p-8 overflow-x-hidden">
        <div className="md:hidden mb-4">
          <details className="bg-white rounded-lg shadow-sm">
            <summary className="list-none cursor-pointer flex items-center gap-2 px-4 py-3 border-b">
              <Menu className="w-5 h-5" />
              <span className="font-medium">منو</span>
            </summary>
            <div className="p-2">
              {/* Mobile nav mirrors AdminSidebar links in the same order */}
              <nav>
                <ul className="space-y-1">
                  {/* Dashboard - Always visible */}
                  <li>
                    <Link
                      href="/admin/dashboard"
                      className={`block px-4 py-3 rounded-lg transition-all ${
                        pathname === "/admin/dashboard"
                          ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                          : "text-black hover:bg-red-100"
                      }`}
                    >
                      داشبورد
                    </Link>
                  </li>

                  {/* Profile - Always visible */}
                  <li>
                    <Link
                      href="/admin/profile"
                      className={`block px-4 py-3 rounded-lg transition-all ${
                        pathname === "/admin/profile"
                          ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                          : "text-black hover:bg-red-100"
                      }`}
                    >
                      پروفایل من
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
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/users"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            کاربران
                          </Link>
                        </li>
                      )}

                      {/* Roles - Requires get_role_list permission */}
                      {hasPermission(PERMISSIONS.ROLE_MANAGEMENT.GET_ROLE_LIST) && (
                        <li>
                          <Link
                            href="/admin/roles"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/roles"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            نقش‌ها
                          </Link>
                        </li>
                      )}

                      {/* Permissions - Requires get_permission_list permission */}
                      {hasPermission(PERMISSIONS.PERMISSION_MANAGEMENT.GET_PERMISSION_LIST) && (
                        <li>
                          <Link
                            href="/admin/permissions"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/permissions"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            دسترسی‌ها
                          </Link>
                        </li>
                      )}

                      {/* Groups - Requires view_groups permission */}
                      {hasPermission(PERMISSIONS.GROUP_MANAGEMENT.VIEW_GROUPS) && (
                        <li>
                          <Link
                            href="/admin/groups"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/groups"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            گروه‌ها
                          </Link>
                        </li>
                      )}

                      {/* Providers - Requires view_providers permission */}
                      {hasPermission(PERMISSIONS.PROVIDER_MANAGEMENT.VIEW_PROVIDERS) && (
                        <li>
                          <Link
                            href="/admin/providers"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/providers"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            تامین کنندگان
                          </Link>
                        </li>
                      )}

                      {/* Accounting - Only show if user has any permissions */}
                      {permissions.length > 0 && (
                        <li>
                          <Link
                            href="/admin/accounting"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/accounting"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            حسابداری
                          </Link>
                        </li>
                      )}

                      {/* Balance - Only show if user has any permissions */}
                      {permissions.length > 0 && (
                        <li>
                          <Link
                            href="/admin/balance"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/balance"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            تراز
                          </Link>
                        </li>
                      )}

                      {/* Form Builder - Only show if user has any permissions */}
                      {permissions.length > 0 && (
                        <li>
                          <button
                            onClick={handleFormBuilderClick}
                            className={`block w-full text-left px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/form-builder"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            سازنده فرم
                          </button>
                        </li>
                      )}

                      {/* Media - Only show if user has any permissions */}
                      {permissions.length > 0 && (
                        <li>
                          <Link
                            href="/admin/media"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/media"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            رسانه
                          </Link>
                        </li>
                      )}

                      {/* Mission - Requires get_missions permission */}
                      {hasPermission(PERMISSIONS.MISSION_MANAGEMENT.GET_MISSIONS) && (
                        <li>
                          <Link
                            href="/admin/mission"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/mission"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            ماموریت
                          </Link>
                        </li>
                      )}

                      {/* Notification - Only show if user has any permissions */}
                      {permissions.length > 0 && (
                        <li>
                          <Link
                            href="/admin/notification"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/notification"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            اعلان
                          </Link>
                        </li>
                      )}

                      {/* Points - Only show if user has any permissions */}
                      {permissions.length > 0 && (
                        <li>
                          <Link
                            href="/admin/points"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/points"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            امتیازات
                          </Link>
                        </li>
                      )}

                      {/* Point (User Points) - Only show if user has any permissions */}
                      {permissions.length > 0 && (
                        <li>
                          <Link
                            href="/admin/point"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/point"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            امتیازات کاربران
                          </Link>
                        </li>
                      )}

                      {/* Process - Only show if user has any permissions */}
                      {permissions.length > 0 && (
                        <li>
                          <Link
                            href="/admin/process"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/process"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            فرایند
                          </Link>
                        </li>
                      )}

                      {/* Report - Only show if user has any permissions */}
                      {permissions.length > 0 && (
                        <li>
                          <Link
                            href="/admin/report"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/report"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            گزارش
                          </Link>
                        </li>
                      )}

                      {/* Reward - Only show if user has any permissions */}
                      {permissions.length > 0 && (
                        <li>
                          <Link
                            href="/admin/reward"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/reward"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            پاداش
                          </Link>
                        </li>
                      )}

                      {/* Wallet - Only show if user has any permissions */}
                      {permissions.length > 0 && (
                        <li>
                          <Link
                            href="/admin/wallet"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/wallet"
                                ? "bg-red-50 text-red-700 border-r-4 border-red-500"
                                : "text-black hover:bg-red-100"
                            }`}
                          >
                            کیف پول
                          </Link>
                        </li>
                      )}
                    </>
                  )}
                </ul>
              </nav>
              <div className="p-2 border-t mt-2 space-y-2">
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
            </div>
          </details>
        </div>
        {children}
      </main>
    </div>
  );
}

