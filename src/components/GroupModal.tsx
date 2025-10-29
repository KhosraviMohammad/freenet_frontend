'use client';

import { useEffect, useState } from 'react';
import { Group, CreateGroupRequest, UpdateGroupRequest } from '@/interfaces';
import { groupService } from '@/services/groups';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

interface GroupModalProps {
  isOpen: boolean;
  group?: Group;
  onClose: () => void;
  onSaved?: () => void;
}

export default function GroupModal({ isOpen, group, onClose, onSaved }: GroupModalProps) {
  const isEdit = Boolean(group);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'NORMAL_USER' | 'ADMIN_USER' | 'PROVIDER_USER'>('NORMAL_USER');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (group) {
      setName(group.name);
      setDescription(group.description);
      setType(group.type);
    } else {
      setName('');
      setDescription('');
      setType('NORMAL_USER');
    }
  }, [group, isOpen]);

  const handleSubmit = async () => {
    if (!name.trim()) {
      toast.error('نام گروه الزامی است');
      return;
    }
    setSaving(true);
    try {
      if (isEdit && group) {
        const payload: UpdateGroupRequest = { name, description, type };
        await groupService.updateGroup(group.id, payload);
        toast.success('گروه به‌روزرسانی شد');
      } else {
        const payload: CreateGroupRequest = { name, description, type };
        await groupService.createGroup(payload);
        toast.success('گروه ایجاد شد');
      }
      onSaved?.();
    } catch {
      toast.error('خطا در ذخیره گروه');
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">{isEdit ? 'ویرایش گروه' : 'ایجاد گروه'}</h2>

        <div className="space-y-4">
          <div>
            <Label htmlFor="group-name">نام</Label>
            <Input id="group-name" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="group-desc">توضیحات</Label>
            <Input id="group-desc" value={description} onChange={e => setDescription(e.target.value)} />
          </div>
          <div>
            <Label>نوع</Label>
            <Select value={type} onValueChange={v => setType(v as 'NORMAL_USER' | 'ADMIN_USER' | 'PROVIDER_USER')}>
              <SelectTrigger>
                <SelectValue placeholder="انتخاب نوع" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="NORMAL_USER">کاربر عادی</SelectItem>
                <SelectItem value="ADMIN_USER">مدیر</SelectItem>
                <SelectItem value="PROVIDER_USER">ارائه‌دهنده</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <Button variant="outline" onClick={onClose} disabled={saving}>انصراف</Button>
          <Button onClick={handleSubmit} disabled={saving}>{saving ? 'در حال ذخیره...' : 'ذخیره'}</Button>
        </div>
      </div>
    </div>
  );
}


