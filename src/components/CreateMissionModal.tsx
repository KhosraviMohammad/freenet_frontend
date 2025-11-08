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
import { CreateMissionRequest, MissionConfigsResponse, MissionConfigResponse } from '@/interfaces';

interface CreateMissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function CreateMissionModal({ isOpen, onClose, onSuccess }: CreateMissionModalProps) {
  const [loading, setLoading] = useState(false);
  const [loadingConfigs, setLoadingConfigs] = useState(false);
  const [configs, setConfigs] = useState<MissionConfigsResponse | null>(null);
  const [selectedTypeConfig, setSelectedTypeConfig] = useState<MissionConfigResponse | null>(null);
  const [formData, setFormData] = useState<CreateMissionRequest>({
    title: '',
    description: '',
    targetDescription: '',
    typeId: '',
    isDefault: true,
    view: 0,
  });

  useEffect(() => {
    if (isOpen) {
      loadConfigs();
    }
  }, [isOpen]);

  const loadConfigs = async () => {
    try {
      setLoadingConfigs(true);
      const data = await missionService.getMissionConfigs();
      console.log('Loaded mission configs:', data);
      console.log('Mission types:', data?.missionTypes);
      console.log('Mission target types:', data?.missionTargetTypes);
      setConfigs(data);
    } catch (error) {
      console.error('Error loading configs:', error);
      toast.error('خطا در بارگذاری تنظیمات');
    } finally {
      setLoadingConfigs(false);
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

  const handleTypeChange = (typeId: string) => {
    setFormData({ ...formData, typeId });
    loadTypeConfig(typeId);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.typeId) {
      toast.error('لطفا عنوان و نوع ماموریت را وارد کنید');
      return;
    }

    try {
      setLoading(true);
      await missionService.createMission(formData);
      toast.success('ماموریت با موفقیت ایجاد شد');
      onSuccess();
      handleClose();
    } catch (error) {
      console.error('Error creating mission:', error);
      toast.error('خطا در ایجاد ماموریت');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      title: '',
      description: '',
      targetDescription: '',
      typeId: '',
      isDefault: true,
      view: 0,
    });
    setSelectedTypeConfig(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>ایجاد ماموریت جدید</DialogTitle>
        </DialogHeader>

        {loadingConfigs ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
              <p className="mt-4 text-gray-600">در حال بارگذاری تنظیمات...</p>
            </div>
          </div>
        ) : (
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
                <Select value={formData.typeId} onValueChange={handleTypeChange} required>
                  <SelectTrigger>
                    <SelectValue placeholder="انتخاب نوع" />
                  </SelectTrigger>
                  <SelectContent>
                    {configs?.missionTypes && configs.missionTypes.length > 0 ? (
                      configs.missionTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="px-2 py-1 text-sm text-gray-500">هیچ موردی یافت نشد</div>
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="missionTargetTypeId">نوع هدف</Label>
                <Select
                  value={formData.missionTargetTypeId}
                  onValueChange={(value) => setFormData({ ...formData, missionTargetTypeId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="انتخاب نوع هدف" />
                  </SelectTrigger>
                  <SelectContent>
                    {configs?.missionTargetTypes && configs.missionTargetTypes.length > 0 ? (
                      configs.missionTargetTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="px-2 py-1 text-sm text-gray-500">هیچ موردی یافت نشد</div>
                    )}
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
                  required={formData.isDefault}
                />
              </div>
            )}
          </div>

          {/* Repetition Config */}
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

          {/* Scheduling Config */}
          <div className="space-y-4 border-t pt-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="isScheduling"
                checked={formData.isScheduling}
                onChange={(e) => setFormData({ ...formData, isScheduling: e.target.checked })}
              />
              <Label htmlFor="isScheduling" className="mr-2">زمان‌بندی</Label>
            </div>

            {formData.isScheduling && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startTime">زمان شروع *</Label>
                  <Input
                    id="startTime"
                    type="datetime-local"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    required={formData.isScheduling}
                  />
                </div>
                <div>
                  <Label htmlFor="endTime">زمان پایان *</Label>
                  <Input
                    id="endTime"
                    type="datetime-local"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    required={formData.isScheduling}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Conditionable Config */}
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
                    required={formData.isConditionable}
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
                      required={formData.isConditionable}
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
                    required={formData.isConditionable}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Marketing Selection Config */}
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
                  required={formData.isMarketingSelection}
                />
              </div>
            )}
          </div>

          {/* Media Config */}
          <div className="space-y-4 border-t pt-4">
            <h3 className="font-semibold">رسانه (اختیاری)</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="mediaName">نام فایل</Label>
                <Input
                  id="mediaName"
                  value={formData.media?.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      media: { ...formData.media!, name: e.target.value },
                    })
                  }
                  placeholder="document.pdf"
                />
              </div>
              <div>
                <Label htmlFor="mediaSource">آدرس فایل</Label>
                <Input
                  id="mediaSource"
                  value={formData.media?.source}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      media: { ...formData.media!, source: e.target.value },
                    })
                  }
                  placeholder="https://example.com/file.pdf"
                />
              </div>
              <div>
                <Label htmlFor="mediaMetaType">نوع فایل</Label>
                <Input
                  id="mediaMetaType"
                  value={formData.media?.metaType}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      media: { ...formData.media!, metaType: e.target.value },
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
                {loading ? 'در حال ایجاد...' : 'ایجاد ماموریت'}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

