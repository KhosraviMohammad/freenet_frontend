'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Upload, Loader2, CheckCircle2, ChevronRight, ChevronLeft, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';
import { missionService } from '@/services/mission';
import { fileService } from '@/services/files';
import { groupService } from '@/services/groups';
import { pointService } from '@/services/point';
import { userService } from '@/services/users';
import { formService } from '@/services/form';
import { usePermissions } from '@/hooks/usePermissions';
import { Mission, UpdateMissionRequest, MissionConfigsResponse, MissionConfigResponse, GetMissionConfigResponse, MyFile, Group, Point, AdminUser, Form } from '@/interfaces';
import { PersianDateTimePicker } from '@/components/ui/persian-datetime-picker';
import moment from 'moment-jalaali';

type Step = 'basic' | 'config' | 'media';

const steps: { id: Step; label: string }[] = [
  { id: 'basic', label: 'اطلاعات پایه' },
  { id: 'config', label: 'تنظیمات' },
  { id: 'media', label: 'رسانه' },
];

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
  const [availableFiles, setAvailableFiles] = useState<MyFile[]>([]);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [groups, setGroups] = useState<Group[]>([]);
  const [loadingGroups, setLoadingGroups] = useState(false);
  const [points, setPoints] = useState<Point[]>([]);
  const [loadingPoints, setLoadingPoints] = useState(false);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [userSearch, setUserSearch] = useState('');
  const [forms, setForms] = useState<Form[]>([]);
  const [loadingForms, setLoadingForms] = useState(false);
  const [currentStep, setCurrentStep] = useState<Step>('basic');
  const { role } = usePermissions();
  const isAdmin = role === 'SYSTEM_ADMIN';
  const [uploadingFile, setUploadingFile] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dateError, setDateError] = useState<string>('');
  const [formData, setFormData] = useState<UpdateMissionRequest>({});

  useEffect(() => {
    if (isOpen && mission) {
      loadConfigs();
      loadMissionConfig();
      initializeFormData();
      loadFiles();
      loadGroups();
      if (isAdmin) {
        loadPoints();
        loadUsers();
      }
      setCurrentStep('basic');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, mission, isAdmin]);

  useEffect(() => {
    if (configs && formData.typeId && isFormType()) {
      loadForms();
    } else {
      setForms([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.typeId, configs]);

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

  const loadFiles = async () => {
    try {
      setLoadingFiles(true);
      const files = await fileService.getMyFiles();
      setAvailableFiles(files);
    } catch (error) {
      console.error('Error loading files:', error);
      toast.error('خطا در بارگذاری فایل‌ها');
    } finally {
      setLoadingFiles(false);
    }
  };

  const loadGroups = async () => {
    try {
      setLoadingGroups(true);
      const groupsData = await groupService.getGroups();
      setGroups(groupsData);
    } catch (error) {
      console.error('Error loading groups:', error);
      toast.error('خطا در بارگذاری گروه‌ها');
    } finally {
      setLoadingGroups(false);
    }
  };

  const loadPoints = async () => {
    try {
      setLoadingPoints(true);
      const response = await pointService.getPoints({ limit: 100, isActive: true });
      setPoints(response.data);
    } catch (error) {
      console.error('Error loading points:', error);
      toast.error('خطا در بارگذاری پوینت‌ها');
    } finally {
      setLoadingPoints(false);
    }
  };

  const loadUsers = async () => {
    try {
      setLoadingUsers(true);
      const response = await userService.getAdminUsers();
      
      // Handle different response structures (same as UsersTable)
      let usersData: AdminUser[] = [];
      
      if (Array.isArray(response)) {
        usersData = response;
      } else if (response && typeof response === 'object') {
        // Check if data is wrapped in a property
        const responseObj = response as Record<string, unknown>;
        if ('data' in responseObj && Array.isArray(responseObj.data)) {
          usersData = responseObj.data as AdminUser[];
        } else if ('results' in responseObj && Array.isArray(responseObj.results)) {
          usersData = responseObj.results as AdminUser[];
        } else if ('users' in responseObj && Array.isArray(responseObj.users)) {
          usersData = responseObj.users as AdminUser[];
        }
      }
      
      setUsers(usersData);
    } catch (error) {
      console.error('Error loading users:', error);
      toast.error('خطا در بارگذاری کاربران');
      setUsers([]);
    } finally {
      setLoadingUsers(false);
    }
  };

  const loadForms = async () => {
    try {
      setLoadingForms(true);
      const response = await formService.getForms({ limit: 100 });
      console.log('Forms API response:', response);
      
      // Handle different response structures
      let formsData: Form[] = [];
      
      if (Array.isArray(response)) {
        formsData = response;
      } else if (response && typeof response === 'object') {
        // Check if data is wrapped in a property
        const responseObj = response as unknown as Record<string, unknown>;
        if ('data' in responseObj && Array.isArray(responseObj.data)) {
          formsData = responseObj.data as Form[];
        } else if ('results' in responseObj && Array.isArray(responseObj.results)) {
          formsData = responseObj.results as Form[];
        } else if ('forms' in responseObj && Array.isArray(responseObj.forms)) {
          formsData = responseObj.forms as Form[];
        } else if (response.data && Array.isArray(response.data)) {
          formsData = response.data;
        }
      }
      
      console.log('Final forms data:', formsData);
      setForms(formsData);
    } catch (error) {
      console.error('Error loading forms:', error);
      toast.error('خطا در بارگذاری فرم‌ها');
      setForms([]);
    } finally {
      setLoadingForms(false);
    }
  };

  const handleFileUpload = async (file: File) => {
    if (!fileService.validateFileType(file)) {
      toast.error('نوع فایل نامعتبر است');
      return;
    }

    if (!fileService.validateFileSize(file, 100)) {
      toast.error('حجم فایل بیش از حد مجاز است');
      return;
    }

    try {
      setUploadingFile(true);
      const response = await fileService.uploadFile(file);
      setFormData({
        ...formData,
        media: {
          name: response.fileName,
          source: response.publicUrl,
          metaType: response.contentType,
        },
      });
      toast.success('فایل با موفقیت آپلود شد');
      await loadFiles();
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('خطا در آپلود فایل');
    } finally {
      setUploadingFile(false);
    }
  };

  const handleFileSelect = (fileName: string) => {
    const selectedFile = availableFiles.find(f => f.fileName === fileName);
    if (selectedFile) {
      setFormData({
        ...formData,
        media: {
          name: selectedFile.fileName,
          source: selectedFile.publicUrl,
          metaType: selectedFile.mimeType,
        },
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const getCurrentStepIndex = () => {
    const availableSteps = getAvailableSteps();
    return availableSteps.findIndex(s => s.id === currentStep);
  };

  const canGoNext = () => {
    if (currentStep === 'basic') {
      return formData.title;
    }
    return true;
  };

  const handleNext = () => {
    if (!canGoNext()) {
      toast.error('لطفا فیلدهای الزامی را پر کنید');
      return;
    }
    const availableSteps = getAvailableSteps();
    const currentIndex = getCurrentStepIndex();
    if (currentIndex < availableSteps.length - 1) {
      setCurrentStep(availableSteps[currentIndex + 1].id);
    }
  };

  const handlePrevious = () => {
    const availableSteps = getAvailableSteps();
    const currentIndex = getCurrentStepIndex();
    if (currentIndex > 0) {
      setCurrentStep(availableSteps[currentIndex - 1].id);
    }
  };

  const initializeFormData = () => {
    if (!mission) return;

    setFormData({
      title: mission.title || '',
      description: mission.description || '',
      targetDescription: mission.targetDescription || '',
      typeId: mission.typeId ?? '',
      missionTargetTypeId: mission.missionTargetType?.id || '',
      pointId: mission.pointId ?? '',
      suplayerId: mission.suplayerId || '',
      startTime: mission.startTime || '',
      endTime: mission.endTime || '',
    });

    if (mission.typeId) {
      loadTypeConfig(mission.typeId);
    }
  };

  useEffect(() => {
    if (missionConfig) {
      setFormData((prev) => ({
        ...prev,
        isDefault: missionConfig.isDefault ?? false,
        view: missionConfig.view ?? 1,
        isRepetition: missionConfig.isRepetition ?? false,
        isScheduling: missionConfig.isScheduling ?? false,
        isConditionable: missionConfig.isConditionable ?? false,
        missionConditionValue: missionConfig.missionConditionValue ?? undefined,
        missionOperationId: missionConfig.missionOperationId || '',
        missionContextConditionId: missionConfig.missionContextConditionId || '',
        isMarketingSelection: missionConfig.isMarketingSelection ?? false,
        userGroupIds: missionConfig.userGroupIds || [],
      }));
    }
  }, [missionConfig]);

  const getAuthToken = (): string | null => {
    if (globalThis.window === undefined) return null;
    return localStorage.getItem('access_token') || sessionStorage.getItem('access_token');
  };

  const isFormType = () => {
    if (!formData.typeId || !configs) return false;
    const selectedType = configs.missionTypes.find(t => t.id === formData.typeId);
    return selectedType?.name.toLowerCase() === 'فرم' || selectedType?.name.toLowerCase() === 'form';
  };

  const isFormTypeWithLink = () => {
    if (!formData.typeId || !configs) return false;
    const selectedType = configs.missionTypes.find(t => t.id === formData.typeId);
    if (!selectedType) return false;
    const isForm = selectedType?.name.toLowerCase() === 'فرم' || selectedType?.name.toLowerCase() === 'form';
    // Check if contentType is "link"
    const contentType = selectedType?.contentType || selectedTypeConfig?.missionType?.contentType;
    return isForm && contentType === 'link';
  };

  const handleCreateForm = () => {
    const token = getAuthToken();
    if (!token) {
      toast.error('لطفا ابتدا وارد سیستم شوید');
      return;
    }
    const formBuilderUrl = `https://freenetstaging.lotustel.ir/form-builder/auth/handoff?token=${token}`;
    window.open(formBuilderUrl, '_blank');
  };

  const getAvailableSteps = () => {
    if (isFormType()) {
      return steps.filter(s => s.id !== 'media');
    }
    return steps;
  };

  const handleTypeChange = (typeId: string) => {
    const selectedType = configs?.missionTypes.find(t => t.id === typeId);
    const isNowFormType = selectedType?.name.toLowerCase() === 'فرم' || selectedType?.name.toLowerCase() === 'form';
    
    const newFormData = { ...formData, typeId };
    
    // Clear media if switching to form type
    if (isNowFormType) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { media: _media, ...rest } = newFormData;
      setFormData(rest);
      if (currentStep === 'media') {
        setCurrentStep('config');
      }
    } else {
      setFormData(newFormData);
    }
    
    loadTypeConfig(typeId);
  };

  const validateDates = (startTime?: string, endTime?: string): boolean => {
    if (!startTime || !endTime) {
      setDateError('');
      return true; // If dates are not set, validation passes (they might be optional)
    }

    try {
      const start = new Date(startTime);
      const end = new Date(endTime);
      
      if (end <= start) {
        setDateError('زمان پایان باید بعد از زمان شروع باشد');
        return false;
      }
      
      setDateError('');
      return true;
    } catch {
      setDateError('فرمت تاریخ نامعتبر است');
      return false;
    }
  };

  const handleStartTimeChange = (value: string) => {
    setFormData({ ...formData, startTime: value });
    if (formData.endTime) {
      validateDates(value, formData.endTime);
    }
  };

  const handleEndTimeChange = (value: string) => {
    setFormData({ ...formData, endTime: value });
    if (formData.startTime) {
      validateDates(formData.startTime, value);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!mission) return;

    if (!formData.title) {
      toast.error('لطفا عنوان ماموریت را وارد کنید');
      return;
    }

    // Validate dates if scheduling is enabled
    if (formData.isScheduling && formData.startTime && formData.endTime) {
      if (!validateDates(formData.startTime, formData.endTime)) {
        toast.error('زمان پایان باید بعد از زمان شروع باشد');
        setCurrentStep('config');
        return;
      }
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
    setDateError('');
    setCurrentStep('basic');
    onClose();
  };

  if (!mission) return null;

  const canEditConfig = mission.status === 'PENDING';

  const renderStepContent = () => {
    switch (currentStep) {
      case 'basic':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="title">عنوان *</Label>
              <Input
                id="title"
                value={formData.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="عنوان ماموریت"
                required
              />
            </div>

            <div>
              <Label htmlFor="description">توضیحات</Label>
              <Textarea
                id="description"
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="توضیحات ماموریت"
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="targetDescription">توضیحات هدف</Label>
              <Textarea
                id="targetDescription"
                value={formData.targetDescription || ''}
                onChange={(e) => setFormData({ ...formData, targetDescription: e.target.value })}
                placeholder="توضیحات هدف ماموریت"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="typeId">نوع ماموریت *</Label>
                <Select 
                  value={formData.typeId || ''} 
                  onValueChange={handleTypeChange} 
                  disabled={!canEditConfig}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="انتخاب نوع" />
                  </SelectTrigger>
                      <SelectContent className="z-[9999]" position="popper">
                    {configs?.missionTypes && configs.missionTypes.length > 0 ? (
                      configs.missionTypes
                        .filter((type) => type.id && type.id.trim() !== '')
                        .map((type) => (
                          <SelectItem key={type.id} value={type.id}>
                            {type.name}
                          </SelectItem>
                        ))
                    ) : (
                      <div className="px-2 py-1.5 text-sm text-gray-500">هیچ موردی یافت نشد</div>
                    )}
                  </SelectContent>
                </Select>
                {!canEditConfig && (
                  <p className="text-xs text-gray-500 mt-1">فقط در وضعیت PENDING قابل تغییر</p>
                )}
              </div>

              <div>
                <Label htmlFor="missionTargetTypeId">نوع هدف</Label>
                <Select
                  value={formData.missionTargetTypeId || ''}
                  onValueChange={(value) => setFormData({ ...formData, missionTargetTypeId: value })}
                  disabled={!canEditConfig}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="انتخاب نوع هدف" />
                  </SelectTrigger>
                  <SelectContent className="z-[9999]" position="popper">
                    {configs?.missionTargetTypes && configs.missionTargetTypes.length > 0 ? (
                      configs.missionTargetTypes
                        .filter((type) => type.id && type.id.trim() !== '')
                        .map((type) => (
                          <SelectItem key={type.id} value={type.id}>
                            {type.name}
                          </SelectItem>
                        ))
                    ) : (
                      <div className="px-2 py-1.5 text-sm text-gray-500">هیچ موردی یافت نشد</div>
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {isAdmin && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="pointId">شناسه امتیاز</Label>
                  {loadingPoints ? (
                    <div className="text-sm text-gray-500 py-2">در حال بارگذاری پوینت‌ها...</div>
                  ) : (
                    <Select
                      value={formData.pointId || ''}
                      onValueChange={(value) => setFormData({ ...formData, pointId: value })}
                      disabled={!canEditConfig}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="انتخاب پوینت" />
                      </SelectTrigger>
                      <SelectContent>
                        {points.length === 0 ? (
                          <div className="px-2 py-1.5 text-sm text-gray-500">هیچ پوینتی یافت نشد</div>
                        ) : (
                          points
                            .filter((point) => point.id && point.id.trim() !== '')
                            .map((point) => (
                              <SelectItem key={point.id} value={point.id}>
                                {point.title} ({point.value} امتیاز)
                              </SelectItem>
                            ))
                        )}
                      </SelectContent>
                    </Select>
                  )}
                </div>

                <div>
                  <Label htmlFor="suplayerId">شناسه ساپلایر</Label>
                  {loadingUsers ? (
                    <div className="text-sm text-gray-500 py-2">در حال بارگذاری کاربران...</div>
                  ) : (
                    <Select
                      value={formData.suplayerId || ''}
                      onValueChange={(value) => {
                        setFormData({ ...formData, suplayerId: value });
                        const selectedUser = users.find(u => u.id === value);
                        setUserSearch(selectedUser ? `${selectedUser.name} ${selectedUser.family}` : '');
                      }}
                      disabled={!canEditConfig}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="انتخاب کاربر" />
                      </SelectTrigger>
                      <SelectContent className="max-h-[400px]">
                        <div className="p-2 border-b">
                          <Input
                            id="userSearch"
                            value={userSearch}
                            onChange={(e) => setUserSearch(e.target.value)}
                            placeholder="جستجوی کاربر..."
                            onClick={(e) => e.stopPropagation()}
                            onKeyDown={(e) => e.stopPropagation()}
                            className="w-full"
                            disabled={!canEditConfig}
                          />
                        </div>
                        <div className="max-h-[300px] overflow-y-auto">
                          {users
                            .filter((user) => {
                              if (!userSearch) return true;
                              const searchLower = userSearch.toLowerCase();
                              const fullName = `${user.name || ''} ${user.family || ''}`.toLowerCase();
                              const email = (user.email || '').toLowerCase();
                              const mobile = (user.mobile || '').toLowerCase();
                              return fullName.includes(searchLower) || email.includes(searchLower) || mobile.includes(searchLower) || user.id.includes(searchLower);
                            })
                            .filter((user) => user.id && user.id.trim() !== '')
                            .map((user) => (
                              <SelectItem key={user.id} value={user.id}>
                                {user.name} {user.family} {user.email && `(${user.email})`}
                              </SelectItem>
                            ))}
                          {users.filter((user) => {
                            if (!userSearch) return false;
                            const searchLower = userSearch.toLowerCase();
                            const fullName = `${user.name || ''} ${user.family || ''}`.toLowerCase();
                            const email = (user.email || '').toLowerCase();
                            const mobile = (user.mobile || '').toLowerCase();
                            return fullName.includes(searchLower) || email.includes(searchLower) || mobile.includes(searchLower) || user.id.includes(searchLower);
                          }).length === 0 && userSearch && (
                            <div className="px-2 py-1.5 text-sm text-gray-500">کاربری یافت نشد</div>
                          )}
                        </div>
                      </SelectContent>
                    </Select>
                  )}
                </div>
              </div>
            )}
          </div>
        );

      case 'config':
        return (
          <div className="space-y-6">
            {!canEditConfig && (
              <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
                این بخش فقط در وضعیت PENDING قابل ویرایش است
              </div>
            )}

            {/* Form Selection for Form Type */}
            {isFormType() && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg space-y-4">
                <div>
                  <Label className="text-sm font-semibold text-red-900">انتخاب فرم</Label>
                  <p className="text-xs text-red-700 mt-1">می‌توانید از فرم‌های موجود انتخاب کنید یا فرم جدید ایجاد کنید</p>
                </div>
                
                {loadingForms ? (
                  <div className="text-sm text-gray-500 py-2">در حال بارگذاری فرم‌ها...</div>
                ) : (
                  <div>
                    <Label htmlFor="formSelect">فرم موجود</Label>
                    <Select
                      value={formData.media?.source || mission?.media?.source || ''}
                      onValueChange={(value) => {
                        // value is the form ID from SelectItem
                        const selectedForm = forms.find(f => f.id === value);
                        setFormData({
                          ...formData,
                          media: {
                            name: selectedForm?.title || mission?.media?.name || '',
                            source: value, // Store form ID in media.source
                            metaType: 'form'
                          }
                        });
                      }}
                      disabled={!canEditConfig}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="انتخاب فرم موجود" />
                      </SelectTrigger>
                      <SelectContent>
                        {forms.length === 0 ? (
                          <div className="px-2 py-1.5 text-sm text-gray-500">هیچ فرمی یافت نشد</div>
                        ) : (
                          forms
                            .filter((form) => form.id && form.id.trim() !== '')
                            .map((form) => (
                              <SelectItem key={form.id} value={form.id}>
                                {form.title} {form.description && `- ${form.description}`}
                              </SelectItem>
                            ))
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Form Builder Button for Form Type with Link */}
                {isFormTypeWithLink() && (
                  <div className="pt-2 border-t">
                    <Button
                      type="button"
                      onClick={handleCreateForm}
                      className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white w-full"
                      disabled={!canEditConfig}
                    >
                      ایجاد فرم جدید
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                )}
              </div>
            )}

            {/* Default Config */}
            <div className="space-y-4 border-b pb-4">
              {canEditConfig && (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isDefault"
                    checked={formData.isDefault}
                    onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                  />
                  <Label htmlFor="isDefault" className="mr-2">کانفیگ پیش‌فرض (بازدید)</Label>
                </div>
              )}

              {formData.isDefault && (
                <div>
                  <Label htmlFor="view">تعداد بازدید *</Label>
                  <Input
                    id="view"
                    type="number"
                    min="1"
                    value={formData.view ?? 1}
                    onChange={(e) => setFormData({ ...formData, view: Number.parseInt(e.target.value, 10) || 1 })}
                    placeholder="تعداد بازدید"
                    disabled={!canEditConfig}
                  />
                </div>
              )}
            </div>

            {/* Repetition */}
            <div className="space-y-4 border-b pb-4">
              {canEditConfig && (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isRepetition"
                    checked={formData.isRepetition}
                    onChange={(e) => setFormData({ ...formData, isRepetition: e.target.checked })}
                  />
                  <Label htmlFor="isRepetition" className="mr-2">قابلیت تکرار</Label>
                </div>
              )}
            </div>

            {/* Scheduling */}
            <div className="space-y-4 border-b pb-4">
              {canEditConfig && (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isScheduling"
                    checked={formData.isScheduling}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      if (checked && !formData.startTime) {
                        // Set default start time to today when enabling scheduling
                        const today = moment().toISOString();
                        setFormData({ ...formData, isScheduling: checked, startTime: today });
                      } else {
                        setFormData({ ...formData, isScheduling: checked });
                      }
                    }}
                  />
                  <Label htmlFor="isScheduling" className="mr-2">زمان‌بندی</Label>
                </div>
              )}

              {(formData.isScheduling || !canEditConfig) && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <PersianDateTimePicker
                      id="startTime"
                      label="زمان شروع"
                      value={formData.startTime || moment().toISOString()}
                      onChange={handleStartTimeChange}
                      disabled={!canEditConfig}
                      showTime={true}
                    />
                    <PersianDateTimePicker
                      id="endTime"
                      label="زمان پایان"
                      value={formData.endTime}
                      onChange={handleEndTimeChange}
                      disabled={!canEditConfig}
                      showTime={true}
                    />
                  </div>
                  {dateError && canEditConfig && (
                    <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-2">
                      {dateError}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Condition */}
            <div className="space-y-4 border-b pb-4">
              {canEditConfig && (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isConditionable"
                    checked={formData.isConditionable}
                    onChange={(e) => setFormData({ ...formData, isConditionable: e.target.checked })}
                  />
                  <Label htmlFor="isConditionable" className="mr-2">شرطی</Label>
                </div>
              )}

              {formData.isConditionable && selectedTypeConfig && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="missionContextConditionId">شرط زمینه *</Label>
                    <Select
                      value={formData.missionContextConditionId || ''}
                      onValueChange={(value) => setFormData({ ...formData, missionContextConditionId: value })}
                      disabled={!canEditConfig}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="انتخاب شرط" />
                      </SelectTrigger>
                      <SelectContent>
                        {selectedTypeConfig.missionContextConditions
                          .filter((condition) => condition.id && condition.id.trim() !== '')
                          .map((condition) => (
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
                        value={formData.missionOperationId || ''}
                        onValueChange={(value) => setFormData({ ...formData, missionOperationId: value })}
                        disabled={!canEditConfig}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="انتخاب عملیات" />
                        </SelectTrigger>
                        <SelectContent>
                          {selectedTypeConfig.missionContextConditions
                            .find((c) => c.id === formData.missionContextConditionId)
                            ?.operation
                            .filter((op) => op.id && op.id.trim() !== '')
                            .map((op) => (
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
                      value={formData.missionConditionValue ?? ''}
                      onChange={(e) => setFormData({ ...formData, missionConditionValue: Number.parseInt(e.target.value, 10) || 0 })}
                      placeholder="مقدار شرط"
                      disabled={!canEditConfig}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Marketing */}
            <div className="space-y-4">
              {canEditConfig && (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isMarketingSelection"
                    checked={formData.isMarketingSelection}
                    onChange={(e) => setFormData({ ...formData, isMarketingSelection: e.target.checked })}
                  />
                  <Label htmlFor="isMarketingSelection" className="mr-2">انتخاب بازاریابی (گروه‌های کاربری)</Label>
                </div>
              )}

              {formData.isMarketingSelection && (
                <div>
                  <Label>گروه‌های کاربری *</Label>
                  {loadingGroups ? (
                    <div className="text-sm text-gray-500 py-2">در حال بارگذاری گروه‌ها...</div>
                  ) : groups.length === 0 ? (
                    <div className="text-sm text-gray-500 py-2">هیچ گروهی یافت نشد</div>
                  ) : (
                    <div className="space-y-2 max-h-60 overflow-y-auto border rounded-md p-3">
                      {groups.map((group) => {
                        const groupIdStr = group.id.toString();
                        const isSelected = formData.userGroupIds?.includes(groupIdStr) || false;
                        return (
                          <div key={group.id} className="flex items-center space-x-2 space-x-reverse">
                            <Checkbox
                              id={`group-${group.id}`}
                              checked={isSelected}
                              onChange={(e) => {
                                const checked = e.target.checked;
                                const currentIds = formData.userGroupIds || [];
                                if (checked) {
                                  setFormData({
                                    ...formData,
                                    userGroupIds: [...currentIds, groupIdStr],
                                  });
                                } else {
                                  setFormData({
                                    ...formData,
                                    userGroupIds: currentIds.filter((id) => id !== groupIdStr),
                                  });
                                }
                              }}
                              disabled={!canEditConfig}
                            />
                            <Label
                              htmlFor={`group-${group.id}`}
                              className="text-sm font-normal cursor-pointer flex-1"
                            >
                              {group.name}
                              {group.description && (
                                <span className="text-gray-500 text-xs mr-2">({group.description})</span>
                              )}
                            </Label>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  {formData.userGroupIds && formData.userGroupIds.length > 0 && (
                    <div className="text-xs text-gray-500 mt-2">
                      {formData.userGroupIds.length} گروه انتخاب شده
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );

      case 'media':
        return (
          <div className="space-y-6">
            {/* File Upload */}
            <div>
              <Label className="mb-2 block">آپلود فایل جدید</Label>
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={`border-2 border-dashed rounded-lg p-6 text-center transition-all ${
                  isDragging
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-300 hover:border-purple-400 bg-gray-50'
                } ${uploadingFile ? 'opacity-50 pointer-events-none' : ''}`}
              >
                <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 mb-2">
                  فایل را اینجا بکشید یا برای انتخاب فایل کلیک کنید
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  فرمت‌های مجاز: تصویر، ویدیو، PDF (حداکثر 100 MB)
                </p>
                <input
                  type="file"
                  id="mission-file-upload-edit"
                  className="hidden"
                  onChange={handleFileChange}
                  accept="image/*,video/*,.pdf"
                  disabled={uploadingFile}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById('mission-file-upload-edit')?.click()}
                  disabled={uploadingFile}
                >
                  {uploadingFile ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      در حال آپلود...
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4 mr-2" />
                      انتخاب فایل
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* File Selection */}
            <div>
              <Label htmlFor="fileSelect" className="mb-2 block">یا انتخاب از فایل‌های آپلود شده</Label>
              <Select
                value={formData.media?.name || mission.media?.name || ''}
                onValueChange={handleFileSelect}
                disabled={loadingFiles}
              >
                <SelectTrigger>
                  <SelectValue placeholder={loadingFiles ? 'در حال بارگذاری...' : 'انتخاب فایل'} />
                </SelectTrigger>
                <SelectContent>
                  {availableFiles.length === 0 ? (
                    <div className="px-2 py-1 text-sm text-gray-500">هیچ فایلی یافت نشد</div>
                  ) : (
                    availableFiles
                      .filter((file) => file.fileName && file.fileName.trim() !== '')
                      .map((file) => (
                        <SelectItem key={file.fileName} value={file.fileName}>
                          {file.originalName || file.fileName} ({fileService.formatFileSize(file.size)})
                        </SelectItem>
                      ))
                  )}
                </SelectContent>
              </Select>
            </div>

            {/* Media Info Display */}
            {(formData.media || mission.media) && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-red-600" />
                  <span className="font-semibold text-red-800">فایل انتخاب شده</span>
                </div>
                <div className="space-y-1 text-sm">
                  <div><span className="font-medium">نام:</span> {formData.media?.name || mission.media?.name}</div>
                  <div className="truncate"><span className="font-medium">آدرس:</span> {formData.media?.source || mission.media?.source}</div>
                  <div><span className="font-medium">نوع:</span> {formData.media?.metaType || mission.media?.metaType}</div>
                </div>
              </div>
            )}

            {/* Manual Input */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div>
                <Label htmlFor="mediaName">نام فایل</Label>
                <Input
                  id="mediaName"
                  value={formData.media?.name || mission.media?.name || ''}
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
                  value={formData.media?.source || mission.media?.source || ''}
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
                  value={formData.media?.metaType || mission.media?.metaType || ''}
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
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>ویرایش ماموریت: {mission.title}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step Navigation */}
          <div className="flex items-center justify-center border-b pb-4">
            <div className="flex items-center gap-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs bg-purple-600 text-white`}>
                {getCurrentStepIndex() + 1}
              </span>
                <span className="text-sm font-medium text-gray-700">
                  {getAvailableSteps().find(s => s.id === currentStep)?.label}
                </span>
                <span className="text-xs text-gray-400">
                  ({getCurrentStepIndex() + 1} از {getAvailableSteps().length})
                </span>
            </div>
          </div>

          {/* Step Content */}
          <div className="min-h-[400px]">
            {renderStepContent()}
          </div>

          <DialogFooter className="flex justify-between">
            <div className="flex gap-2">
              {getCurrentStepIndex() > 0 && (
                <Button type="button" variant="outline" onClick={handlePrevious}>
                  <ChevronRight className="w-4 h-4 mr-2" />
                  قبلی
                </Button>
              )}
                {getCurrentStepIndex() < getAvailableSteps().length - 1 && (
                  <Button type="button" onClick={handleNext}>
                    بعدی
                    <ChevronLeft className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </div>
              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={handleClose} disabled={loading}>
                  لغو
                </Button>
                {getCurrentStepIndex() === getAvailableSteps().length - 1 && (
                  <Button type="submit" disabled={loading}>
                    {loading ? 'در حال بروزرسانی...' : 'بروزرسانی ماموریت'}
                  </Button>
                )}
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

