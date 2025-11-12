// @collaps
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import UsersTable from "@/components/UsersTable";
import AddUserModal from "@/components/AddUserModal";

export default function UsersPage() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleUserAdded = () => {
    // Trigger refresh of the users table
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="px-2 sm:px-0">
      <div className="mb-4 sm:mb-6 lg:mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-1 sm:mb-2">مدیریت کاربران</h1>
          <p className="text-sm sm:text-base text-gray-600">لیست و مدیریت کاربران سیستم</p>
        </div>
        <Button
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white flex items-center justify-center gap-2 w-full sm:w-auto"
          size="sm"
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-sm sm:text-base">افزودن کاربر</span>
        </Button>
      </div>

      <UsersTable refreshTrigger={refreshTrigger} />
      <AddUserModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onUserAdded={handleUserAdded}
      />
    </div>
  );
}

