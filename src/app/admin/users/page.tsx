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
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">مدیریت کاربران</h1>
          <p className="text-gray-600">لیست و مدیریت کاربران سیستم</p>
        </div>
        <Button
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          افزودن کاربر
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

