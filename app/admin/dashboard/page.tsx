// @collapse
import DashboardStats from "@/components/DashboardStats";
import RecentActivity from "@/components/RecentActivity";

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">داشبورد</h1>
        <p className="text-gray-600">خلاصه آمار و اطلاعات سیستم</p>
      </div>

      <DashboardStats />
      <RecentActivity />
    </div>
  );
}


