"use client";

import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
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
} from "lucide-react";

export default function AdminSidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    router.push("/login");
  };

  return (
    <aside className="w-64 bg-white shadow-lg hidden md:flex md:flex-col md:h-screen md:sticky md:top-0">
      <div className="p-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <h2 className="text-2xl font-bold text-center">پنل مدیریت</h2>
        <p className="text-center text-white/80 text-xs mt-1">مدیریت سیستم</p>
      </div>

      <nav className="p-4 flex-1 overflow-y-auto">
        <ul className="space-y-1">
          <li>
            <Link
              href="/admin/dashboard"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/dashboard"
                  ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                  : "text-gray-700 hover:bg-gray-100 hover:translate-x-1"
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>داشبورد</span>
            </Link>
          </li>
          <li>
            <Link
              href="/admin/profile"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/profile"
                  ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                  : "text-gray-700 hover:bg-gray-100 hover:translate-x-1"
              }`}
            >
              <UserCircle className="w-5 h-5" />
              <span>پروفایل من</span>
            </Link>
          </li>
          <li className="pt-2">
            <div className="px-4 py-2 text-xs font-semibold text-gray-500">سرویس‌ها</div>
          </li>
          <li>
            <Link
              href="/admin/users"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/users"
                  ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                  : "text-gray-700 hover:bg-gray-100 hover:translate-x-1"
              }`}
            >
              <Users className="w-5 h-5" />
              <span>کاربران</span>
            </Link>
          </li>
          <li>
            <Link
              href="/admin/roles"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/roles"
                  ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                  : "text-gray-700 hover:bg-gray-100 hover:translate-x-1"
              }`}
            >
              <Shield className="w-5 h-5" />
              <span>نقش‌ها</span>
            </Link>
          </li>
          <li>
            <Link
              href="/admin/accounting"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/accounting"
                  ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                  : "text-gray-700 hover:bg-gray-100 hover:translate-x-1"
              }`}
            >
              <Calculator className="w-5 h-5" />
              <span>حسابداری</span>
            </Link>
          </li>
          <li>
            <Link
              href="/admin/balance"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/balance"
                  ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                  : "text-gray-700 hover:bg-gray-100 hover:translate-x-1"
              }`}
            >
              <Scale className="w-5 h-5" />
              <span>تراز</span>
            </Link>
          </li>
          <li>
            <Link
              href="/admin/form-builder"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/form-builder"
                  ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                  : "text-gray-700 hover:bg-gray-100 hover:translate-x-1"
              }`}
            >
              <ClipboardList className="w-5 h-5" />
              <span>سازنده فرم</span>
            </Link>
          </li>
          <li>
            <Link
              href="/admin/media"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/media"
                  ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                  : "text-gray-700 hover:bg-gray-100 hover:translate-x-1"
              }`}
            >
              {/* eslint-disable-next-line jsx-a11y/alt-text */}
              <Image className="w-5 h-5" />
              <span>رسانه</span>
            </Link>
          </li>
          <li>
            <Link
              href="/admin/mission"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/mission"
                  ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                  : "text-gray-700 hover:bg-gray-100 hover:translate-x-1"
              }`}
            >
              <Flag className="w-5 h-5" />
              <span>ماموریت</span>
            </Link>
          </li>
          <li>
            <Link
              href="/admin/notification"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/notification"
                  ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                  : "text-gray-700 hover:bg-gray-100 hover:translate-x-1"
              }`}
            >
              <Bell className="w-5 h-5" />
              <span>اعلان</span>
            </Link>
          </li>
          <li>
            <Link
              href="/admin/point"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/point"
                  ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                  : "text-gray-700 hover:bg-gray-100 hover:translate-x-1"
              }`}
            >
              <Coins className="w-5 h-5" />
              <span>امتیاز</span>
            </Link>
          </li>
          <li>
            <Link
              href="/admin/process"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/process"
                  ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                  : "text-gray-700 hover:bg-gray-100 hover:translate-x-1"
              }`}
            >
              <Activity className="w-5 h-5" />
              <span>فرایند</span>
            </Link>
          </li>
          <li>
            <Link
              href="/admin/report"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/report"
                  ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                  : "text-gray-700 hover:bg-gray-100 hover:translate-x-1"
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              <span>گزارش</span>
            </Link>
          </li>
          <li>
            <Link
              href="/admin/reward"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/reward"
                  ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                  : "text-gray-700 hover:bg-gray-100 hover:translate-x-1"
              }`}
            >
              <Gift className="w-5 h-5" />
              <span>پاداش</span>
            </Link>
          </li>
          <li>
            <Link
              href="/admin/wallet"
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === "/admin/wallet"
                  ? "bg-purple-50 text-purple-700 border-r-4 border-purple-500"
                  : "text-gray-700 hover:bg-gray-100 hover:translate-x-1"
              }`}
            >
              <Wallet className="w-5 h-5" />
              <span>کیف پول</span>
            </Link>
          </li>
        </ul>
      </nav>

      <div className="p-4 border-t bg-gray-50">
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
