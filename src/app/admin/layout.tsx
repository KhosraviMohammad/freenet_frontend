"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/AdminSidebar";
import { Menu } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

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
    <div className="min-h-screen bg-gray-100 flex">
      <AdminSidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="md:hidden mb-4">
          <details className="bg-white rounded-lg shadow-sm">
            <summary className="list-none cursor-pointer flex items-center gap-2 px-4 py-3 border-b">
              <Menu className="w-5 h-5" />
              <span className="font-medium">منو</span>
            </summary>
            <div className="p-2">
              {/* Inline mobile nav mirrors AdminSidebar links */}
              <nav>
                <ul className="space-y-2">
                  <li>
                    <a href="/admin/dashboard" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">داشبورد</a>
                  </li>
                  <li>
                    <a href="/admin/profile" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">پروفایل من</a>
                  </li>
                  <li>
                    <a href="/admin/users" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">مدیریت کاربران</a>
                  </li>
                  <li>
                    <a href="/admin/roles" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">مدیریت نقش‌ها</a>
                  </li>
                  <li className="pt-2 px-4 text-xs font-semibold text-gray-500">سرویس‌ها</li>
                  <li>
                    <a href="/admin/users" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">کاربران</a>
                  </li>
                  <li>
                    <a href="/admin/accounting" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">حسابداری</a>
                  </li>
                  <li>
                    <a href="/admin/balance" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">تراز</a>
                  </li>
                  <li>
                    <a href="/admin/form-builder" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">سازنده فرم</a>
                  </li>
                  <li>
                    <a href="/admin/media" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">رسانه</a>
                  </li>
                  <li>
                    <a href="/admin/mission" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">ماموریت</a>
                  </li>
                  <li>
                    <a href="/admin/notification" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">اعلان</a>
                  </li>
                  <li>
                    <a href="/admin/point" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">امتیاز</a>
                  </li>
                  <li>
                    <a href="/admin/process" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">فرایند</a>
                  </li>
                  <li>
                    <a href="/admin/report" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">گزارش</a>
                  </li>
                  <li>
                    <a href="/admin/reward" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">پاداش</a>
                  </li>
                  <li>
                    <a href="/admin/wallet" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">کیف پول</a>
                  </li>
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

