'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { missionService } from '@/services/mission';
import { Mission, UpdateMissionRequest, MissionConfigsResponse, MissionConfigResponse, GetMissionConfigResponse } from '@/interfaces';

interface EditMissionModalProps {
  isOpen: boolean;
  mission: Mission | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function EditMissionModal({ isOpen, mission, onClose, onSuccess }: EditMissionModalProps) {
  const [loading, setLoading] = useState(false);
  const [configs, setConfigs] = useState<MissionConfigsResponse | null>(null);
  const [selectedTypeConfig, setSelectedTypeConfig] = useState<MissionConfigResponse | null>(null);
  const [missionConfig, setMissionConfig] = useState<GetMissionConfigResponse | null>(null);
  const [formData, setFormData] = useState<UpdateMissionRequest>({});

  useEffect(() => {
    if (isOpen && mission) {
      loadConfigs();
      loadMissionConfig();
      initializeFormData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, mission]);

  const loadConfigs = async () => {
    try {
      const data = await missionService.getMissionConfigs();
      console.log('Loaded mission configs (edit):', data);
      setConfigs(data);
    } catch (error) {
      console.error('Error loading configs:', error);
      toast.error('خطا در بارگذاری تنظیمات');
    }
  };

  const loadMissionConfig = async () => {
    if (!mission) return;
    try {
      const data = await missionService.getMissionConfigById(mission.id);
      setMissionConfig(data);
    } catch (error) {
      console.error('Error loading mission config:', error);
    }
  };

  const loadTypeConfig = async (typeId: string) => {
    try {
      const data = await missionService.getMissionConfig(typeId);
      setSelectedTypeConfig(data);
    } catch (error) {
      console.error('Error loading type config:', error);
    }
  };

  const initializeFormData = () => {
    if (!mission) return;

    setFormData({
      title: mission.title,
      description: mission.description,
      targetDescription: mission.targetDescription,
      typeId: mission.typeId ?? undefined,
      missionTargetTypeId: mission.missionTargetType?.id,
      pointId: mission.pointId ?? undefined,
      suplayerId: mission.suplayerId,
      startTime: mission.startTime,
      endTime: mission.endTime,
    });

    if (mission.typeId) {
      loadTypeConfig(mission.typeId);
    }
  };

  useEffect(() => {
    if (missionConfig) {
      setFormData((prev) => ({
        ...prev,
        isDefault: missionConfig.isDefault,
        view: missionConfig.view,
        isRepetition: missionConfig.isRepetition,
        isScheduling: missionConfig.isScheduling,
        isConditionable: missionConfig.isConditionable,
        missionConditionValue: missionConfig.missionConditionValue,
        missionOperationId: missionConfig.missionOperationId,
        missionContextConditionId: missionConfig.missionContextConditionId,
        isMarketingSelection: missionConfig.isMarketingSelection,
        userGroupIds: missionConfig.userGroupIds,
      }));
    }
  }, [missionConfig]);

  const handleTypeChange = (typeId: string) => {
    setFormData({ ...formData, typeId });
    loadTypeConfig(typeId);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!mission) return;

    if (!formData.title) {
      toast.error('لطفا عنوان ماموریت را وارد کنید');
      return;
    }

    try {
      setLoading(true);
      await missionService.updateMission(mission.id, formData);
      toast.success('ماموریت با موفقیت بروزرسانی شد');
      onSuccess();
      handleClose();
    } catch (error) {
      console.error('Error updating mission:', error);
      toast.error('خطا در بروزرسانی ماموریت');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({});
    setSelectedTypeConfig(null);
    setMissionConfig(null);
    onClose();
  };

  if (!mission) return null;

  const canEditConfig = mission.status === 'PENDING';

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>ویرایش ماموریت: {mission.title}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">اطلاعات پایه</h3>
            
            <div>
              <Label htmlFor="title">عنوان *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="عنوان ماموریت"
                required
              />
            </div>

            <div>
              <Label htmlFor="description">توضیحات</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="توضیحات ماموریت"
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="targetDescription">توضیحات هدف</Label>
              <Textarea
                id="targetDescription"
                value={formData.targetDescription}
                onChange={(e) => setFormData({ ...formData, targetDescription: e.target.value })}
                placeholder="توضیحات هدف ماموریت"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="typeId">نوع ماموریت *</Label>
                <Select 
                  value={formData.typeId} 
                  onValueChange={handleTypeChange} 
                  disabled={!canEditConfig}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="انتخاب نوع" />
                  </SelectTrigger>
                  <SelectContent>
                    {configs?.missionTypes.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {!canEditConfig && (
                  <p className="text-xs text-gray-500 mt-1">فقط در وضعیت PENDING قابل تغییر</p>
                )}
              </div>

              <div>
                <Label htmlFor="missionTargetTypeId">نوع هدف</Label>
                <Select
                  value={formData.missionTargetTypeId}
                  onValueChange={(value) => setFormData({ ...formData, missionTargetTypeId: value })}
                  disabled={!canEditConfig}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="انتخاب نوع هدف" />
                  </SelectTrigger>
                  <SelectContent>
                    {configs?.missionTargetTypes.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="pointId">شناسه امتیاز</Label>
                <Input
                  id="pointId"
                  value={formData.pointId}
                  onChange={(e) => setFormData({ ...formData, pointId: e.target.value })}
                  placeholder="شناسه امتیاز"
                />
              </div>

              <div>
                <Label htmlFor="suplayerId">شناسه ساپلایر</Label>
                <Input
                  id="suplayerId"
                  value={formData.suplayerId}
                  onChange={(e) => setFormData({ ...formData, suplayerId: e.target.value })}
                  placeholder="شناسه ساپلایر"
                />
              </div>
            </div>
          </div>

          {/* Default Config */}
          {canEditConfig && (
            <div className="space-y-4 border-t pt-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isDefault"
                  checked={formData.isDefault}
                  onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                />
                <Label htmlFor="isDefault" className="mr-2">کانفیگ پیش‌فرض (بازدید)</Label>
              </div>

              {formData.isDefault && (
                <div>
                  <Label htmlFor="view">تعداد بازدید *</Label>
                  <Input
                    id="view"
                    type="number"
                    min="1"
                    value={formData.view}
                    onChange={(e) => setFormData({ ...formData, view: parseInt(e.target.value) || 0 })}
                    placeholder="تعداد بازدید"
                  />
                </div>
              )}
            </div>
          )}

          {/* Repetition Config */}
          {canEditConfig && (
            <div className="space-y-4 border-t pt-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isRepetition"
                  checked={formData.isRepetition}
                  onChange={(e) => setFormData({ ...formData, isRepetition: e.target.checked })}
                />
                <Label htmlFor="isRepetition" className="mr-2">قابلیت تکرار</Label>
              </div>
            </div>
          )}

          {/* Scheduling Config */}
          <div className="space-y-4 border-t pt-4">
            {canEditConfig && (
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isScheduling"
                  checked={formData.isScheduling}
                  onChange={(e) => setFormData({ ...formData, isScheduling: e.target.checked })}
                />
                <Label htmlFor="isScheduling" className="mr-2">زمان‌بندی</Label>
              </div>
            )}

            {(formData.isScheduling || !canEditConfig) && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startTime">زمان شروع</Label>
                  <Input
                    id="startTime"
                    type="datetime-local"
                    value={formData.startTime ? new Date(formData.startTime).toISOString().slice(0, 16) : ''}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="endTime">زمان پایان</Label>
                  <Input
                    id="endTime"
                    type="datetime-local"
                    value={formData.endTime ? new Date(formData.endTime).toISOString().slice(0, 16) : ''}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Conditionable Config */}
          {canEditConfig && (
            <div className="space-y-4 border-t pt-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isConditionable"
                  checked={formData.isConditionable}
                  onChange={(e) => setFormData({ ...formData, isConditionable: e.target.checked })}
                />
                <Label htmlFor="isConditionable" className="mr-2">شرطی</Label>
              </div>

              {formData.isConditionable && selectedTypeConfig && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="missionContextConditionId">شرط زمینه *</Label>
                    <Select
                      value={formData.missionContextConditionId}
                      onValueChange={(value) => setFormData({ ...formData, missionContextConditionId: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="انتخاب شرط" />
                      </SelectTrigger>
                      <SelectContent>
                        {selectedTypeConfig.missionContextConditions.map((condition) => (
                          <SelectItem key={condition.id} value={condition.id}>
                            {condition.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {formData.missionContextConditionId && (
                    <div>
                      <Label htmlFor="missionOperationId">عملیات *</Label>
                      <Select
                        value={formData.missionOperationId}
                        onValueChange={(value) => setFormData({ ...formData, missionOperationId: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="انتخاب عملیات" />
                        </SelectTrigger>
                        <SelectContent>
                          {selectedTypeConfig.missionContextConditions
                            .find((c) => c.id === formData.missionContextConditionId)
                            ?.operation.map((op) => (
                              <SelectItem key={op.id} value={op.id}>
                                {op.name}
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  <div>
                    <Label htmlFor="missionConditionValue">مقدار شرط *</Label>
                    <Input
                      id="missionConditionValue"
                      type="number"
                      value={formData.missionConditionValue}
                      onChange={(e) => setFormData({ ...formData, missionConditionValue: parseInt(e.target.value) || 0 })}
                      placeholder="مقدار شرط"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Marketing Selection Config */}
          {canEditConfig && (
            <div className="space-y-4 border-t pt-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isMarketingSelection"
                  checked={formData.isMarketingSelection}
                  onChange={(e) => setFormData({ ...formData, isMarketingSelection: e.target.checked })}
                />
                <Label htmlFor="isMarketingSelection" className="mr-2">انتخاب بازاریابی (گروه‌های کاربری)</Label>
              </div>

              {formData.isMarketingSelection && (
                <div>
                  <Label htmlFor="userGroupIds">شناسه‌های گروه کاربری (با کاما جدا کنید) *</Label>
                  <Input
                    id="userGroupIds"
                    value={formData.userGroupIds?.join(', ')}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        userGroupIds: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                      })
                    }
                    placeholder="group-1, group-2"
                  />
                </div>
              )}
            </div>
          )}

          {/* Media Config */}
          <div className="space-y-4 border-t pt-4">
            <h3 className="font-semibold">رسانه (اختیاری)</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="mediaName">نام فایل</Label>
                <Input
                  id="mediaName"
                  value={formData.media?.name || mission.media?.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      media: { 
                        name: e.target.value,
                        source: formData.media?.source || mission.media?.source || '',
                        metaType: formData.media?.metaType || mission.media?.metaType || ''
                      },
                    })
                  }
                  placeholder="document.pdf"
                />
              </div>
              <div>
                <Label htmlFor="mediaSource">آدرس فایل</Label>
                <Input
                  id="mediaSource"
                  value={formData.media?.source || mission.media?.source}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      media: { 
                        name: formData.media?.name || mission.media?.name || '',
                        source: e.target.value,
                        metaType: formData.media?.metaType || mission.media?.metaType || ''
                      },
                    })
                  }
                  placeholder="https://example.com/file.pdf"
                />
              </div>
              <div>
                <Label htmlFor="mediaMetaType">نوع فایل</Label>
                <Input
                  id="mediaMetaType"
                  value={formData.media?.metaType || mission.media?.metaType}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      media: { 
                        name: formData.media?.name || mission.media?.name || '',
                        source: formData.media?.source || mission.media?.source || '',
                        metaType: e.target.value
                      },
                    })
                  }
                  placeholder="application/pdf"
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose} disabled={loading}>
              لغو
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'در حال بروزرسانی...' : 'بروزرسانی ماموریت'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

