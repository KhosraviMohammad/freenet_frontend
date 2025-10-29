"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import GroupsTable from "@/components/GroupsTable";
import GroupModal from "@/components/GroupModal";

export default function GroupsPage() {
  const [showModal, setShowModal] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">مدیریت گروه‌ها</h1>
          <p className="text-gray-600">ایجاد، ویرایش و مدیریت اعضای گروه‌ها</p>
        </div>
        <Button
          onClick={() => setShowModal(true)}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          افزودن گروه
        </Button>
      </div>

      <GroupsTable onCreateClicked={() => setShowModal(true)} refreshKey={refreshKey} />

      <GroupModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSaved={() => { setShowModal(false); setRefreshKey((k) => k + 1); }}
      />
    </div>
  );
}


