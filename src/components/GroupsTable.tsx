'use client';

import { useCallback, useEffect, useState } from 'react';
import { Group } from '@/interfaces';
import { groupService } from '@/services/groups';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Edit, Trash2, Users } from 'lucide-react';
import { ResponsiveTable } from '@/components/ui/responsive-table';
import GroupModal from './GroupModal';
import GroupMembersModal from './GroupMembersModal';
import DeleteConfirmationModal from './DeleteConfirmationModal';

interface GroupsTableProps {
  onCreateClicked?: () => void;
  refreshKey?: number;
}

export default function GroupsTable({ onCreateClicked, refreshKey }: GroupsTableProps) {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const [editModal, setEditModal] = useState<{ isOpen: boolean; group: Group | null }>({
    isOpen: false,
    group: null,
  });

  const [membersModal, setMembersModal] = useState<{ isOpen: boolean; group: Group | null }>({
    isOpen: false,
    group: null,
  });

  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    group: Group | null;
    isLoading: boolean;
    membersCount: number;
    checkingMembers: boolean;
    members: Array<{
      id: string;
      name: string;
      family: string;
      mobile: string;
    }>;
  }>({
    isOpen: false,
    group: null,
    isLoading: false,
    membersCount: 0,
    checkingMembers: false,
    members: []
  });

  const loadGroups = useCallback(async () => {
    try {
      setLoading(true);
      const data = await groupService.getGroups();
      setGroups(data);
    } catch (error) {
      console.error('Error loading groups:', error);
      toast.error('خطا در بارگذاری گروه‌ها');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadGroups();
  }, [loadGroups, refreshKey]);

  const handleDelete = async (group: Group) => {
    // Check if group has members before deletion
    setDeleteModal({
      isOpen: true,
      group,
      isLoading: false,
      membersCount: 0,
      checkingMembers: true,
      members: []
    });

    try {
      const membersData = await groupService.getGroupMembers(group.id);
      setDeleteModal(prev => ({
        ...prev,
        membersCount: membersData.length,
        members: membersData.map(m => ({
          id: m.user.id,
          name: m.user.name,
          family: m.user.family,
          mobile: m.user.mobile
        })),
        checkingMembers: false
      }));
    } catch (error) {
      console.error('Error checking group members:', error);
      setDeleteModal(prev => ({
        ...prev,
        checkingMembers: false
      }));
    }
  };

  const confirmDeleteGroup = async () => {
    if (!deleteModal.group) return;

    setDeleteModal(prev => ({ ...prev, isLoading: true }));

    try {
      await groupService.deleteGroup(deleteModal.group.id);
      toast.success('گروه حذف شد');
      await loadGroups();
      setDeleteModal({
        isOpen: false,
        group: null,
        isLoading: false,
        membersCount: 0,
        checkingMembers: false,
        members: []
      });
    } catch (error) {
      console.error('Error deleting group:', error);
      toast.error('خطا در حذف گروه');
      setDeleteModal(prev => ({ ...prev, isLoading: false }));
    }
  };

  const cancelDeleteGroup = () => {
    setDeleteModal({
      isOpen: false,
      group: null,
      isLoading: false,
      membersCount: 0,
      checkingMembers: false,
      members: []
    });
  };

  const filtered = groups.filter(g =>
    [g.name, g.description, g.type].some(v => (v || '').toString().toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 p-3 sm:p-4 border-b">
        <Input
          placeholder="جستجو..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="text-sm"
        />
        <Button variant="outline" onClick={loadGroups} size="sm" className="whitespace-nowrap">بازخوانی</Button>
        {onCreateClicked && (
          <Button onClick={onCreateClicked} size="sm" className="whitespace-nowrap">ایجاد گروه</Button>
        )}
      </div>

      <ResponsiveTable>
        <table className="min-w-full text-xs sm:text-sm">
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr className="text-right text-gray-600">
              <th className="px-2 sm:px-3 py-2 font-semibold">نام</th>
              <th className="px-2 sm:px-3 py-2 font-semibold">توضیحات</th>
              <th className="px-2 sm:px-3 py-2 font-semibold">نوع</th>
              <th className="px-2 sm:px-3 py-2 font-semibold">اعضا</th>
              <th className="px-2 sm:px-3 py-2 font-semibold">اقدامات</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td className="px-2 sm:px-3 py-6 text-center text-sm" colSpan={5}>در حال بارگذاری...</td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td className="px-2 sm:px-3 py-6 text-center text-sm" colSpan={5}>موردی یافت نشد</td>
              </tr>
            ) : (
              filtered.map(group => (
                <tr key={group.id} className="border-t hover:bg-gray-50">
                  <td className="px-2 sm:px-3 py-2 font-medium">
                    <span className="block max-w-[120px] sm:max-w-[150px] truncate" title={group.name}>{group.name}</span>
                  </td>
                  <td className="px-2 sm:px-3 py-2 text-gray-700">
                    <span className="block max-w-[150px] sm:max-w-[250px] truncate" title={group.description}>{group.description}</span>
                  </td>
                  <td className="px-2 sm:px-3 py-2">
                    <span className="block max-w-[80px] sm:max-w-[100px] truncate" title={group.type}>{group.type}</span>
                  </td>
                  <td className="px-2 sm:px-3 py-2 text-center">{group._count?.users ?? '-'}</td>
                  <td className="px-2 sm:px-3 py-2">
                    <div className="flex items-center gap-1 flex-wrap">
                      <Button size="sm" variant="outline" onClick={() => setMembersModal({ isOpen: true, group })} className="text-xs px-2 py-1 h-auto">
                        <Users className="w-3 h-3 sm:w-4 sm:h-4 sm:ml-1" />
                        <span className="hidden sm:inline">اعضا</span>
                      </Button>
                      <Button size="sm" variant="secondary" onClick={() => setEditModal({ isOpen: true, group })} className="text-xs px-2 py-1 h-auto">
                        <Edit className="w-3 h-3 sm:w-4 sm:h-4 sm:ml-1" />
                        <span className="hidden sm:inline">ویرایش</span>
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleDelete(group)} className="text-xs px-2 py-1 h-auto">
                        <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 sm:ml-1" />
                        <span className="hidden sm:inline">حذف</span>
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </ResponsiveTable>

      <GroupModal
        isOpen={editModal.isOpen}
        group={editModal.group ?? undefined}
        onClose={() => setEditModal({ isOpen: false, group: null })}
        onSaved={() => {
          setEditModal({ isOpen: false, group: null });
          loadGroups();
        }}
      />

      <GroupMembersModal
        isOpen={membersModal.isOpen}
        group={membersModal.group ?? undefined}
        onClose={() => setMembersModal({ isOpen: false, group: null })}
        onChanged={loadGroups}
      />

      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={cancelDeleteGroup}
        onConfirm={confirmDeleteGroup}
        title="حذف گروه"
        message={
          deleteModal.checkingMembers
            ? "در حال بررسی اعضای گروه..."
            : deleteModal.membersCount > 0
            ? `هشدار: این گروه دارای ${deleteModal.membersCount} عضو است. آیا از حذف این گروه اطمینان دارید؟ این عمل قابل بازگشت نیست.`
            : "آیا از حذف این گروه اطمینان دارید؟ این عمل قابل بازگشت نیست."
        }
        itemName={deleteModal.group?.name}
        isLoading={deleteModal.isLoading}
        members={deleteModal.members.map(member => ({
          id: member.id,
          name: member.name,
          family: member.family,
          mobile: member.mobile
        }))}
      />
    </div>
  );
}


