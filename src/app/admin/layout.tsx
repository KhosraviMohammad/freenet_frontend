"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import AdminSidebar from "@/components/AdminSidebar";
import { Menu } from "lucide-react";
import { usePermissions } from "@/hooks/usePermissions";
import { PERMISSIONS } from "@/constants/permissions";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { hasPermission, permissions } = usePermissions();

  useEffect(() => {
    const authStatus = localStorage.getItem("isAuthenticated");
    if (authStatus === "true") {
      setIsAuthenticated(true);
    } else {
      router.push("/login");
    }
  }, [router]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 sm:bg-gray-100 flex">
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
                          ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                          : "text-gray-700 hover:bg-gray-100"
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
                          ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      پروفایل من
                    </Link>
                  </li>

                  {/* Only show services section if user has any permissions */}
                  {permissions.length > 0 && (
                    <>
                      <li className="pt-2">
                        <div className="px-4 py-2 text-xs font-semibold text-gray-500">سرویس‌ها</div>
                      </li>

                      {/* Users - Requires view_all_users permission */}
                      {hasPermission(PERMISSIONS.USER_MANAGEMENT.VIEW_ALL_USERS) && (
                        <li>
                          <Link
                            href="/admin/users"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/users"
                                ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                                : "text-gray-700 hover:bg-gray-100"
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
                                ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                                : "text-gray-700 hover:bg-gray-100"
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
                                ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                                : "text-gray-700 hover:bg-gray-100"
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
                                ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                                : "text-gray-700 hover:bg-gray-100"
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
                                ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                                : "text-gray-700 hover:bg-gray-100"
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
                                ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                                : "text-gray-700 hover:bg-gray-100"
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
                                ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                                : "text-gray-700 hover:bg-gray-100"
                            }`}
                          >
                            تراز
                          </Link>
                        </li>
                      )}

                      {/* Form Builder - Only show if user has any permissions */}
                      {permissions.length > 0 && (
                        <li>
                          <Link
                            href="/admin/form-builder"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/form-builder"
                                ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                                : "text-gray-700 hover:bg-gray-100"
                            }`}
                          >
                            سازنده فرم
                          </Link>
                        </li>
                      )}

                      {/* Media - Only show if user has any permissions */}
                      {permissions.length > 0 && (
                        <li>
                          <Link
                            href="/admin/media"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/media"
                                ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                                : "text-gray-700 hover:bg-gray-100"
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
                                ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                                : "text-gray-700 hover:bg-gray-100"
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
                                ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                                : "text-gray-700 hover:bg-gray-100"
                            }`}
                          >
                            اعلان
                          </Link>
                        </li>
                      )}

                      {/* Point - Only show if user has any permissions */}
                      {permissions.length > 0 && (
                        <li>
                          <Link
                            href="/admin/point"
                            className={`block px-4 py-3 rounded-lg transition-all ${
                              pathname === "/admin/point"
                                ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                                : "text-gray-700 hover:bg-gray-100"
                            }`}
                          >
                            امتیاز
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
                                ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                                : "text-gray-700 hover:bg-gray-100"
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
                                ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                                : "text-gray-700 hover:bg-gray-100"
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
                                ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                                : "text-gray-700 hover:bg-gray-100"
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
                                ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                                : "text-gray-700 hover:bg-gray-100"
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
            </div>
          </details>
        </div>
        {children}
      </main>
    </div>
  );
}

