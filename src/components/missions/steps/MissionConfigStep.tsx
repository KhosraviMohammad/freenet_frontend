'use client';

import { useState } from 'react';
import { Controller, Control, FieldErrors, UseFormWatch, UseFormSetValue } from 'react-hook-form';
import {
  Box,
  TextField,
  FormControlLabel,
  Switch,
  Checkbox,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  Paper,
  Typography,
  Button,
  CircularProgress,
} from '@mui/material';
import { ExternalLink } from 'lucide-react';
import { PersianDateTimePicker } from '@/components/ui/persian-datetime-picker';
import moment from 'moment-jalaali';
import { Form } from '@/interfaces/form';
import { 
  useGetMissionConfigsQuery,
  useGetMissionTypeConfigQuery,
} from '@/store/api/missions';
import { useGetFormsQuery } from '@/store/api/formBuilder';
import { useGetGroupsQuery } from '@/store/api/userManagement';
import { toast } from 'sonner';

import type { CreateMissionFormData } from '../schemas/missionFormSchema';

interface MissionConfigStepProps {
  control: Control<CreateMissionFormData>;
  errors: FieldErrors<CreateMissionFormData>;
  watch: UseFormWatch<CreateMissionFormData>;
  setValue: UseFormSetValue<CreateMissionFormData>;
  triggerValidation?: () => Promise<boolean>;
}

export default function MissionConfigStep({
  control,
  errors,
  watch,
  setValue,
}: MissionConfigStepProps) {
  const [dateError, setDateError] = useState<string>('');
  
  const selectedTypeId = watch('typeId');
  const isDefault = watch('isDefault');
  const isScheduling = watch('isScheduling');
  const isConditionable = watch('isConditionable');
  const isMarketingSelection = watch('isMarketingSelection');
  const missionContextConditionId = watch('missionContextConditionId');
  const startTime = watch('startTime');
  const endTime = watch('endTime');
  const userGroupIds = watch('userGroupIds') || [];

  // Redux API queries
  const { data: missionConfigs } = useGetMissionConfigsQuery();
  const { data: selectedTypeConfig } = useGetMissionTypeConfigQuery(selectedTypeId || '', {
    skip: !selectedTypeId,
  });
  
  const isFormType = () => {
    if (!selectedTypeId || !missionConfigs) return false;
    const selectedType = missionConfigs.missionTypes.find(t => t.id === selectedTypeId);
    return selectedType?.name.toLowerCase() === 'فرم' || selectedType?.name.toLowerCase() === 'form';
  };

  const { data: formsResponse, isLoading: loadingForms } = useGetFormsQuery(
    { limit: 100 },
    {
      skip: !selectedTypeId || !isFormType(),
    }
  );
  
  const forms: Form[] = Array.isArray(formsResponse) 
    ? formsResponse 
    : ((formsResponse as unknown as { data?: Form[]; results?: Form[] })?.data || (formsResponse as unknown as { data?: Form[]; results?: Form[] })?.results || []) as Form[];

  const { data: groups = [], isLoading: loadingGroups } = useGetGroupsQuery();

  const isFormTypeWithLink = () => {
    if (!selectedTypeId || !missionConfigs) return false;
    const selectedType = missionConfigs.missionTypes.find(t => t.id === selectedTypeId);
    if (!selectedType) return false;
    const isForm = selectedType?.name.toLowerCase() === 'فرم' || selectedType?.name.toLowerCase() === 'form';
    const contentType = selectedType?.contentType || selectedTypeConfig?.missionType?.contentType;
    return isForm && contentType === 'link';
  };

  const handleCreateForm = () => {
    const token = typeof window !== 'undefined' 
      ? (localStorage.getItem('access_token') || sessionStorage.getItem('access_token'))
      : null;
    if (!token) {
      toast.error('لطفا ابتدا وارد سیستم شوید');
      return;
    }
    const formBuilderUrl = `https://freenetstaging.lotustel.ir/form-builder/auth/handoff?token=${token}`;
    window.open(formBuilderUrl, '_blank');
  };

  const validateDates = (start?: string, end?: string): boolean => {
    if (!start || !end) {
      setDateError('');
      return true;
    }

    try {
      const startDate = new Date(start);
      const endDate = new Date(end);
      
      if (endDate <= startDate) {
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
    setValue('startTime', value);
    if (endTime) {
      validateDates(value, endTime);
    }
  };

  const handleEndTimeChange = (value: string) => {
    setValue('endTime', value);
    if (startTime) {
      validateDates(startTime, value);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Form Selection for Form Type */}
      {isFormType() && (
        <Paper sx={{ p: 2, bgcolor: 'error.50', border: 1, borderColor: 'error.200' }}>
          <Typography variant="subtitle2" fontWeight="bold" color="error.dark" sx={{ mb: 1 }}>
            انتخاب فرم
          </Typography>
          <Typography variant="caption" color="error.main" sx={{ mb: 2, display: 'block' }}>
            می‌توانید از فرم‌های موجود انتخاب کنید یا فرم جدید ایجاد کنید
          </Typography>
          
          {loadingForms ? (
            <CircularProgress size={20} />
          ) : (
            <Controller
              name="media"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth size="small">
                  <InputLabel>فرم موجود</InputLabel>
                  <Select
                    value={field.value?.source || ''}
                    label="فرم موجود"
                    onChange={(e) => {
                      const selectedForm = forms.find(f => f.id === e.target.value);
                      field.onChange({
                        name: selectedForm?.title || '',
                        source: e.target.value,
                        metaType: 'form',
                      });
                    }}
                  >
                    {forms.map((form) => (
                      <MenuItem key={form.id} value={form.id}>
                        {form.title} {form.description && `- ${form.description}`}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}
            />
          )}

          {isFormTypeWithLink() && (
            <Button
              variant="contained"
              onClick={handleCreateForm}
              startIcon={<ExternalLink size={18} />}
              sx={{
                mt: 2,
                bgcolor: '#800020',
                '&:hover': {
                  bgcolor: '#600010',
                },
              }}
            >
              ایجاد فرم جدید
            </Button>
          )}
        </Paper>
      )}

      {/* Default Config */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', pb: 2 }}>
        <Controller
          name="isDefault"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Switch
                  {...field}
                  checked={field.value ?? true}
                  color="primary"
                />
              }
              label="کانفیگ پیش‌فرض (بازدید)"
            />
          )}
        />

        {isDefault && (
          <Controller
            name="view"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="تعداد بازدید *"
                variant="outlined"
                type="number"
                fullWidth
                size="small"
                inputProps={{ min: 1 }}
                error={!!errors.view}
                helperText={errors.view?.message}
                onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : 1)}
                sx={{ mt: 2 }}
              />
            )}
          />
        )}
      </Box>

      {/* Repetition */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', pb: 2 }}>
        <Controller
          name="isRepetition"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Switch
                  {...field}
                  checked={field.value ?? false}
                  color="primary"
                />
              }
              label="قابلیت تکرار"
            />
          )}
        />
      </Box>

      {/* Scheduling */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', pb: 2 }}>
        <Controller
          name="isScheduling"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Switch
                  {...field}
                  checked={field.value ?? false}
                  color="primary"
                  onChange={(e) => {
                    field.onChange(e.target.checked);
                    if (e.target.checked && !startTime) {
                      setValue('startTime', moment().toISOString());
                    }
                  }}
                />
              }
              label="زمان‌بندی"
            />
          )}
        />

        {isScheduling && (
          <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
            <Box sx={{ flex: 1 }}>
              <PersianDateTimePicker
                label="زمان شروع"
                value={startTime || moment().toISOString()}
                onChange={handleStartTimeChange}
                showTime={true}
              />
            </Box>
            <Box sx={{ flex: 1 }}>
              <PersianDateTimePicker
                label="زمان پایان"
                value={endTime || ''}
                onChange={handleEndTimeChange}
                showTime={true}
              />
            </Box>
          </Box>
        )}

        {dateError && (
          <Alert severity="error" sx={{ mt: 1 }}>
            {dateError}
          </Alert>
        )}
      </Box>

      {/* Condition */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', pb: 2 }}>
        <Controller
          name="isConditionable"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Switch
                  {...field}
                  checked={field.value ?? false}
                  color="primary"
                />
              }
              label="شرطی"
            />
          )}
        />

        {isConditionable && selectedTypeConfig && (
          <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Controller
              name="missionContextConditionId"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth size="small">
                  <InputLabel>شرط زمینه *</InputLabel>
                  <Select
                    {...field}
                    label="شرط زمینه *"
                    value={field.value || ''}
                  >
                    {selectedTypeConfig.missionContextConditions.map((condition) => (
                      <MenuItem key={condition.id} value={condition.id}>
                        {condition.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}
            />

            {missionContextConditionId && (
              <Controller
                name="missionOperationId"
                control={control}
                render={({ field }) => {
                  const selectedCondition = selectedTypeConfig.missionContextConditions.find(
                    (c) => c.id === missionContextConditionId
                  );
                  
                  return (
                    <FormControl fullWidth size="small">
                      <InputLabel>عملیات *</InputLabel>
                      <Select
                        {...field}
                        label="عملیات *"
                        value={field.value || ''}
                      >
                        {selectedCondition?.operation.map((op) => (
                          <MenuItem key={op.id} value={op.id}>
                            {op.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  );
                }}
              />
            )}

            <Controller
              name="missionConditionValue"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="مقدار شرط *"
                  variant="outlined"
                  type="number"
                  fullWidth
                  size="small"
                  error={!!errors.missionConditionValue}
                  helperText={errors.missionConditionValue?.message}
                  onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : 0)}
                />
              )}
            />
          </Box>
        )}
      </Box>

      {/* Marketing */}
      <Box>
        <Controller
          name="isMarketingSelection"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Switch
                  {...field}
                  checked={field.value ?? false}
                  color="primary"
                />
              }
              label="انتخاب بازاریابی (گروه‌های کاربری)"
            />
          )}
        />

        {isMarketingSelection && (
          <Box sx={{ mt: 2 }}>
            {loadingGroups ? (
              <CircularProgress size={20} />
            ) : groups.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                هیچ گروهی یافت نشد
              </Typography>
            ) : (
              <Paper sx={{ p: 2, maxHeight: 300, overflowY: 'auto', border: 1, borderColor: 'divider' }}>
                {groups.map((group) => {
                  const groupIdStr = group.id.toString();
                  const isSelected = userGroupIds.includes(groupIdStr);
                  
                  return (
                    <FormControlLabel
                      key={group.id}
                      control={
                        <Checkbox
                          checked={isSelected}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            const currentIds = userGroupIds || [];
                            if (checked) {
                              setValue('userGroupIds', [...currentIds, groupIdStr]);
                            } else {
                              setValue('userGroupIds', currentIds.filter((id) => id !== groupIdStr));
                            }
                          }}
                        />
                      }
                      label={
                        <Box>
                          <Typography variant="body2">{group.name}</Typography>
                          {group.description && (
                            <Typography variant="caption" color="text.secondary">
                              {group.description}
                            </Typography>
                          )}
                        </Box>
                      }
                      sx={{ display: 'flex', mb: 1 }}
                    />
                  );
                })}
              </Paper>
            )}
            {userGroupIds.length > 0 && (
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                {userGroupIds.length} گروه انتخاب شده
              </Typography>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
}

