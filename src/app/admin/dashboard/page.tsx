"use client";

import { Users, Wifi } from "lucide-react";

export default function DashboardPage() {
  const stats = [
    {
      title: "کل کاربران",
      value: "0",
      icon: Users,
      color: "bg-blue-500",
    },
    {
      title: "تعداد تامین کنندگان",
      value: "0",
      icon: Wifi,
      color: "bg-green-500",
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">داشبورد</h1>
        <p className="text-gray-600">خلاصه آمار و اطلاعات سیستم</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-gray-600 text-sm mb-1">{stat.title}</h3>
            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">فعالیت‌های اخیر</h2>
        <div className="text-center text-gray-500 py-8">
          هنوز فعالیتی ثبت نشده است
        </div>
      </div>
    </div>
  );
}

