"use client";

import { useState } from "react";
import ProvidersTable from "@/components/ProvidersTable";

export default function ProvidersPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleProviderUpdated = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="px-2 sm:px-0">
      <div className="mb-4 sm:mb-6 lg:mb-8">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-1 sm:mb-2">مدیریت ارائه‌دهندگان</h1>
        <p className="text-sm sm:text-base text-gray-600">لیست و مدیریت ارائه‌دهندگان محتوا</p>
      </div>

      <ProvidersTable refreshTrigger={refreshTrigger} />
    </div>
  );
}

