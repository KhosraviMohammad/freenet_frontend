'use client';

import { useState } from 'react';
import MissionsTable from '@/components/MissionsTable';
import CreateMissionModal from '@/components/CreateMissionModal';
import EditMissionModal from '@/components/EditMissionModal';
import { Mission } from '@/interfaces';

export default function MissionPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);

  const handleCreateSuccess = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  const handleEditSuccess = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  const handleEdit = (mission: Mission) => {
    setSelectedMission(mission);
    setEditModalOpen(true);
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">مدیریت ماموریت‌ها</h1>
        <p className="text-gray-600 mt-2">ایجاد، ویرایش و مدیریت ماموریت‌های سیستم</p>
      </div>

      <MissionsTable
        refreshTrigger={refreshTrigger}
        onEdit={handleEdit}
        onCreate={() => setCreateModalOpen(true)}
      />

      <CreateMissionModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSuccess={handleCreateSuccess}
      />

      <EditMissionModal
        isOpen={editModalOpen}
        mission={selectedMission}
        onClose={() => {
          setEditModalOpen(false);
          setSelectedMission(null);
        }}
        onSuccess={handleEditSuccess}
      />
    </div>
  );
}


