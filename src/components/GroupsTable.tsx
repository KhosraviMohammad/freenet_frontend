'use client';

import { useCallback, useEffect, useState } from 'react';
import { Group } from '@/interfaces';
import { groupService } from '@/services/groups';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Edit, Trash2, Users } from 'lucide-react';
import GroupModal from './GroupModal';
import GroupMembersModal from './GroupMembersModal';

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

  const handleDelete = async (groupId: number) => {
    if (!confirm('حذف این گروه؟')) return;
    try {
      await groupService.deleteGroup(groupId);
      toast.success('گروه حذف شد');
      loadGroups();
    } catch {
      toast.error('خطا در حذف گروه');
    }
  };

  const filtered = groups.filter(g =>
    [g.name, g.description, g.type].some(v => (v || '').toString().toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex items-center gap-3 mb-4">
        <Input
          placeholder="جستجو در نام/توضیح/نوع"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <Button variant="outline" onClick={loadGroups}>بازخوانی</Button>
        {onCreateClicked && (
          <Button onClick={onCreateClicked}>ایجاد گروه</Button>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-right text-gray-600">
              <th className="px-3 py-2">نام</th>
              <th className="px-3 py-2">توضیحات</th>
              <th className="px-3 py-2">نوع</th>
              <th className="px-3 py-2">تعداد اعضا</th>
              <th className="px-3 py-2">اقدامات</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td className="px-3 py-6 text-center" colSpan={5}>در حال بارگذاری...</td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td className="px-3 py-6 text-center" colSpan={5}>موردی یافت نشد</td>
              </tr>
            ) : (
              filtered.map(group => (
                <tr key={group.id} className="border-t">
                  <td className="px-3 py-2 font-medium">{group.name}</td>
                  <td className="px-3 py-2 text-gray-700">{group.description}</td>
                  <td className="px-3 py-2">{group.type}</td>
                  <td className="px-3 py-2">{group._count?.users ?? '-'}</td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline" onClick={() => setMembersModal({ isOpen: true, group })}>
                        <Users className="w-4 h-4" /> اعضا
                      </Button>
                      <Button size="sm" variant="secondary" onClick={() => setEditModal({ isOpen: true, group })}>
                        <Edit className="w-4 h-4" /> ویرایش
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleDelete(group.id)}>
                        <Trash2 className="w-4 h-4" /> حذف
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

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
    </div>
  );
}


