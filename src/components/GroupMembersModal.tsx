'use client';

import { useEffect, useMemo, useState } from 'react';
import { AddGroupMembersRequest, Group, GroupMember, AdminUser, AdminUserFilters } from '@/interfaces';
import { groupService } from '@/services/groups';
import { userService } from '@/services/users';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

interface GroupMembersModalProps {
  isOpen: boolean;
  group?: Group;
  onClose: () => void;
  onChanged?: () => void;
}

export default function GroupMembersModal({ isOpen, group, onClose, onChanged }: GroupMembersModalProps) {
  const [loading, setLoading] = useState(false);
  const [members, setMembers] = useState<GroupMember[]>([]);

  // Users list (like admin users page)
  const [allUsers, setAllUsers] = useState<AdminUser[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [userSearch, setUserSearch] = useState('');
  const [filters, setFilters] = useState<AdminUserFilters>({});

  // Selection
  const [selectedUserIds, setSelectedUserIds] = useState<Set<string>>(new Set());

  const groupId = group?.id ?? null;

  const currentMemberIds = useMemo(() => new Set(members.map(m => m.user.id)), [members]);

  const loadMembers = async () => {
    if (!groupId) return;
    try {
      setLoading(true);
      const data = await groupService.getGroupMembers(groupId);
      setMembers(data);
    } catch {
      toast.error('خطا در بارگذاری اعضا');
    } finally {
      setLoading(false);
    }
  };

  const loadUsers = async () => {
    try {
      setUsersLoading(true);
      const data = await userService.getAdminUsers({ ...filters, search: userSearch || undefined });
      setAllUsers(data);
    } catch {
      toast.error('خطا در بارگذاری کاربران');
    } finally {
      setUsersLoading(false);
    }
  };

  useEffect(() => {
    const init = async () => {
      if (isOpen && groupId) {
        await Promise.all([loadMembers(), loadUsers()]);
        setSelectedUserIds(new Set());
      } else {
        setMembers([]);
        setAllUsers([]);
        setSelectedUserIds(new Set());
      }
    };
    void init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, groupId]);

  const handleAddMembers = async () => {
    if (!groupId || selectedUserIds.size === 0) return;
    const ids = Array.from(selectedUserIds).filter(id => !currentMemberIds.has(id));
    if (ids.length === 0) {
      toast.message('کاربر جدیدی برای افزودن انتخاب نشده است');
      return;
    }
    try {
      const payload: AddGroupMembersRequest = { user_ids: ids };
      await groupService.addGroupMembers(groupId, payload);
      toast.success('اعضا افزوده شدند');
      setSelectedUserIds(new Set());
      await loadMembers();
      onChanged?.();
    } catch {
      toast.error('خطا در افزودن اعضا');
    }
  };

  const handleRemove = async (userId: string) => {
    if (!groupId) return;
    try {
      await groupService.removeGroupMember(groupId, userId);
      toast.success('عضو حذف شد');
      loadMembers();
      onChanged?.();
    } catch {
      toast.error('خطا در حذف عضو');
    }
  };

  if (!isOpen || !group) return null;

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-5xl h-[80vh] rounded-lg shadow p-6 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">مدیریت اعضای گروه: {group.name}</h2>
          <Button variant="outline" onClick={onClose}>بستن</Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 flex-1 min-h-0">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">اعضای فعلی</h3>
              <Button variant="outline" onClick={loadMembers} disabled={loading}>بازخوانی</Button>
            </div>
            <div className="h-[60vh] overflow-y-auto border rounded">
              {loading ? (
                <div className="p-4 text-center">در حال بارگذاری...</div>
              ) : members.length === 0 ? (
                <div className="p-4 text-center text-gray-600">عضوی یافت نشد</div>
              ) : (
                <ul className="divide-y">
                  {members.map(m => (
                    <li key={m.user.id} className="flex items-center justify-between px-3 py-2">
                      <div>
                        <div className="font-medium">{m.user.name} {m.user.family}</div>
                        <div className="text-xs text-gray-600">{m.user.mobile}</div>
                        <div className="text-xs text-gray-500">ID: {m.user.id}</div>
                      </div>
                      <Button size="sm" variant="destructive" onClick={() => handleRemove(m.user.id)}>حذف</Button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">افزودن اعضا</h3>
              <div className="text-xs text-gray-600">{selectedUserIds.size} انتخاب شده</div>
            </div>

            <div className="mb-3 grid grid-cols-1 gap-2">
              <div>
                <Label htmlFor="user-search">جستجوی کاربر</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="user-search"
                    placeholder="نام، موبایل یا ..."
                    value={userSearch}
                    onChange={e => setUserSearch(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        setFilters(prev => ({ ...prev, search: userSearch }));
                        void loadUsers();
                      }
                    }}
                  />
                  <Button variant="outline" onClick={() => { setFilters(prev => ({ ...prev, search: userSearch })); loadUsers(); }} disabled={usersLoading}>جستجو</Button>
                  <Button variant="ghost" onClick={() => { setUserSearch(''); setFilters(prev => ({ ...prev, search: undefined })); loadUsers(); }}>حذف جستجو</Button>
                </div>
              </div>
            </div>

            <div className="border rounded flex-1 min-h-0 overflow-y-auto">
              {usersLoading ? (
                <div className="p-4 text-center">در حال بارگذاری کاربران...</div>
              ) : allUsers.length === 0 ? (
                <div className="p-4 text-center text-gray-600">کاربری یافت نشد</div>
              ) : (
                <ul className="divide-y">
                  {allUsers.map(u => {
                    const checked = selectedUserIds.has(u.id);
                    const alreadyMember = currentMemberIds.has(u.id);
                    return (
                      <li key={u.id} className="flex items-center justify-between px-3 py-2">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={alreadyMember}
                            onChange={() => {
                              setSelectedUserIds(prev => {
                                const next = new Set(prev);
                                if (next.has(u.id)) next.delete(u.id); else next.add(u.id);
                                return next;
                              });
                            }}
                          />
                          <div>
                            <div className="font-medium">
                              {u.name} {u.family} {alreadyMember && <span className="text-xs text-green-700">(عضو)</span>}
                            </div>
                            <div className="text-xs text-gray-600">{u.mobile}</div>
                            <div className="text-xs text-gray-500">ID: {u.id}</div>
                          </div>
                        </label>
                        {checked && !alreadyMember && (
                          <Button size="sm" variant="outline" onClick={() => setSelectedUserIds(prev => { const n = new Set(prev); n.delete(u.id); return n; })}>حذف از انتخاب</Button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between mt-3">
              <Button variant="ghost" onClick={() => setSelectedUserIds(new Set())}>پاک کردن انتخاب</Button>
              <Button onClick={handleAddMembers} disabled={selectedUserIds.size === 0}>افزودن کاربران انتخاب‌شده</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


