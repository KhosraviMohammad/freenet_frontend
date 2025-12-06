'use client';

import { useState, useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  CircularProgress,
  Typography,
  IconButton,
  Stepper,
  Step,
  StepLabel,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { closeEditMissionDialog } from '@/store/actions';
import { useGetMissionQuery, useUpdateMissionMutation, useGetMissionConfigsQuery, useGetMissionConfigByIdQuery } from '@/store/api/missions';
import { toast } from 'sonner';
import { getReadableError } from '@/utils/errors/appErrors';
import { SYSTEM_ERRORS } from '@/utils/errors/registry';
import { getStatusLabel } from '@/constants/missionStatus';
import { UpdateMissionRequest } from '@/interfaces/mission';
import { usePermissions } from '@/hooks/usePermissions';
import {
  createMissionFormSchema,
  basicInfoStepSchema,
  configStepSchema,
  mediaStepSchema,
  getMissionFormDefaultValues,
  type CreateMissionFormData,
} from './schemas/missionFormSchema';
import { z } from 'zod';
import MissionBasicInfoStep from './steps/MissionBasicInfoStep';
import MissionConfigStep from './steps/MissionConfigStep';
import MissionMediaStep from './steps/MissionMediaStep';

const steps = ['اطلاعات پایه', 'تنظیمات', 'رسانه'];

export default function EditMissionDialog() {
  const dispatch = useAppDispatch();
  const { editDialogOpen, selectedMission } = useAppSelector((state) => state.missions);
  const [activeStep, setActiveStep] = useState(0);
  const { role } = usePermissions();
  const isProvider = role === 'CONTENT_PROVIDER';

  const { data: mission, isLoading: isLoadingMission } = useGetMissionQuery(selectedMission || '', {
    skip: !selectedMission,
  });
  const missionConfigDetailSteateQuery = useGetMissionConfigByIdQuery(mission?.id || '', {
    skip: !mission?.id,
  });
  const [updateMission, { isLoading: isUpdating }] = useUpdateMissionMutation();
  const { data: missionConfigs } = useGetMissionConfigsQuery();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
    trigger,
    setValue,
  } = useForm<CreateMissionFormData>({
    resolver: zodResolver(createMissionFormSchema),
    defaultValues: getMissionFormDefaultValues(),
  });
  const selectedTypeId = watch('typeId');

  // Reset conditional fields when typeId changes
  useEffect(() => {
    if (selectedTypeId) {
      setValue('isConditionable', false);
      setValue('missionContextConditionId', '');
      setValue('missionOperationId', '');
      setValue('missionConditionValue', 0);
    }
  }, [selectedTypeId, setValue]);

  // Load mission data into form
  useEffect(() => {
    if (mission && missionConfigDetailSteateQuery.data) {
      reset({
        title: mission.title || '',
        description: mission.description || '',
        targetDescription: mission.targetDescription || '',
        typeId: mission?.type?.id || '',
        missionTargetTypeId: mission.missionTargetType?.id || '',
        pointId: mission.pointId || '',
        suplayerId: mission.suplayerId || '',
        view: missionConfigDetailSteateQuery.data?.view || 1,
        isDefault: missionConfigDetailSteateQuery.data?.isDefault || false,
        isRepetition: missionConfigDetailSteateQuery.data?.isRepetition || false,
        isScheduling: missionConfigDetailSteateQuery.data?.isScheduling || false,
        startTime: missionConfigDetailSteateQuery.data?.startTime || '',
        endTime: missionConfigDetailSteateQuery.data?.endTime || '',
        isConditionable: missionConfigDetailSteateQuery.data?.isConditionable || false,
        missionContextConditionId: missionConfigDetailSteateQuery.data?.missionContextConditionId || '',
        missionOperationId: missionConfigDetailSteateQuery.data?.missionOperationId || '',
        missionConditionValue: missionConfigDetailSteateQuery.data?.missionConditionValue || 0,
        isMarketingSelection: missionConfigDetailSteateQuery.data?.isMarketingSelection || false,
        userGroupIds: missionConfigDetailSteateQuery.data?.userGroupIds || [],
        media: mission.media
          ? {
              name: mission.media.name,
              source: mission.media.source,
              metaType: mission.media.metaType,
            }
          : undefined,
      });
    }
    
  }, [mission, reset, setValue, missionConfigDetailSteateQuery.data]);

  // Reset form when dialog closes
  useEffect(() => {
    if (!editDialogOpen) {
      reset();
      setActiveStep(0);
    }
  }, [editDialogOpen, reset]);

  const handleClose = () => {
    dispatch(closeEditMissionDialog());
    reset();
    setActiveStep(0);
  };

  const validateStep = async (step: number, formData: CreateMissionFormData): Promise<boolean> => {
    try {
      if (step === 0) {
        const basicData: any = {
          title: formData.title,
          description: formData.description,
          targetDescription: formData.targetDescription,
          typeId: formData.typeId,
          missionTargetTypeId: formData.missionTargetTypeId,
          pointId: formData.pointId,
          suplayerId: formData.suplayerId,
        };
        
        await basicInfoStepSchema.parseAsync(basicData);
        return await trigger(['title', 'description', 'targetDescription', 'typeId']);
      } else if (step === 1) {
        const configData: any = {
          isDefault: formData.isDefault,
          view: formData.view,
          isRepetition: formData.isRepetition,
          isScheduling: formData.isScheduling,
          startTime: formData.startTime,
          endTime: formData.endTime,
          isConditionable: formData.isConditionable,
          missionContextConditionId: formData.missionContextConditionId,
          missionOperationId: formData.missionOperationId,
          missionConditionValue: formData.missionConditionValue,
          isMarketingSelection: formData.isMarketingSelection,
          userGroupIds: formData.userGroupIds,
        };
        
        await configStepSchema.parseAsync(configData);
        return await trigger([
          'isDefault',
          'isRepetition',
          'isScheduling',
          'startTime',
          'endTime',
          'isConditionable',
          'missionContextConditionId',
          'missionOperationId',
          'missionConditionValue',
          'isMarketingSelection',
          'userGroupIds',
          'view',
        ]);
      } else if (step === 2) {
        const mediaData = {
          media: formData.media,
        };
        await mediaStepSchema.parseAsync(mediaData);
        return await trigger(['media']);
      }
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        error.issues.forEach((issue: z.ZodIssue) => {
          const path = issue.path.join('.') as keyof CreateMissionFormData;
          setValue(path, formData[path], { shouldValidate: true });
        });
        await trigger();
      }
      return false;
    }
  };

  const handleNext = async () => {
    const formData = watch();
    const isValid = await validateStep(activeStep, formData);

    if (!isValid) {
      return;
    }

    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const onSubmit: SubmitHandler<CreateMissionFormData> = async (data) => {
    if (!selectedMission) return;

    // Check if mission status is COMPLETED or CANCELLED
    if (mission?.status === 'COMPLETED' || mission?.status === 'CANCELLED') {
      const statusLabel = mission?.status ? getStatusLabel(mission.status) : 'نامشخص';
      toast.error(`به دلیل وضعیت "${statusLabel}" قابل ویرایش نیست`);
      return;
    }

    try {
      const missionData: UpdateMissionRequest = {
        title: data.title,
        description: data.description,
        targetDescription: data.targetDescription,
        typeId: data.typeId,
        missionTargetTypeId: data.missionTargetTypeId || undefined,
        pointId: data.pointId || undefined,
        suplayerId: data.suplayerId || undefined,
        view: data.view,
        isDefault: data.isDefault ?? true,
        isRepetition: data.isRepetition,
        isScheduling: data.isScheduling,
        ...(data.startTime && data.startTime.trim() !== '' ? { startTime: data.startTime } : {}),
        ...(data.endTime && data.endTime.trim() !== '' ? { endTime: data.endTime } : {}),
        isConditionable: data.isConditionable,
        missionContextConditionId: data.missionContextConditionId,
        missionOperationId: data.missionOperationId,
        missionConditionValue: data.missionConditionValue,
        isMarketingSelection: data.isMarketingSelection,
        userGroupIds: data.userGroupIds,
        media: data.media,
      };

      await updateMission({
        id: selectedMission,
        data: missionData,
      }).unwrap();

      toast.success('ماموریت با موفقیت بروزرسانی شد');
      handleClose();
    } catch (error) {
      const errorMessage = getReadableError(error);
      toast.error(errorMessage || SYSTEM_ERRORS.UNKNOWN.message);
    }
  };

  const getAvailableSteps = () => {
    return steps;
  };

  const renderStepContent = () => {
    const availableSteps = getAvailableSteps();
    const currentStepIndex = availableSteps.findIndex((_, index) => index === activeStep);
    const currentStepName = availableSteps[currentStepIndex];

    if (currentStepName === 'اطلاعات پایه') {
      return (
        <MissionBasicInfoStep
          control={control}
          errors={errors}
          pointId={mission?.pointId}
          suplayerId={mission?.suplayerId}
        />
      );
    }

    if (currentStepName === 'تنظیمات') {
      return (
        <MissionConfigStep
          control={control}
          errors={errors}
          triggerValidation={async () => {
            return await trigger([
              'isDefault',
              'isRepetition',
              'isScheduling',
              'startTime',
              'endTime',
              'isConditionable',
              'missionContextConditionId',
              'missionOperationId',
              'missionConditionValue',
              'isMarketingSelection',
              'userGroupIds',
            ]);
          }}
        />
      );
    }

    if (currentStepName === 'رسانه') {
      return (
        <MissionMediaStep
          control={control}
          errors={errors}
          watch={watch}
          setValue={setValue}
          media={mission?.media}
          triggerValidation={async () => {
            return await trigger(['media']);
          }}
        />
      );
    }

    return null;
  };

  const availableSteps = getAvailableSteps();

  return (
    <Dialog
      open={editDialogOpen}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <DialogTitle
          sx={{
            pb: 2,
            borderBottom: 1,
            borderColor: 'divider',
            position: 'sticky',
            top: 0,
            bgcolor: 'background.paper',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography component="span" variant="h6" fontWeight="bold">
            ویرایش ماموریت
          </Typography>
          <IconButton
            onClick={handleClose}
            size="small"
            sx={{
              color: 'text.secondary',
              '&:hover': {
                bgcolor: 'action.hover',
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        {isLoadingMission ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress size={32} />
          </Box>
        ) : (
          <>
            <Box sx={{ px: 3, pt: 2 }}>
              <Stepper activeStep={activeStep} alternativeLabel>
                {availableSteps.map((label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
              </Stepper>
            </Box>

            <DialogContent
              sx={{
                pt: 3,
                overflowY: 'auto',
                flex: 1,
                minHeight: 0,
              }}
            >
              {renderStepContent()}
            </DialogContent>

            <DialogActions
              sx={{
                px: 3,
                py: 2,
                borderTop: 1,
                borderColor: 'divider',
                position: 'sticky',
                bottom: 0,
                bgcolor: 'background.paper',
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
              }}
            >
              {isProvider && mission?.status !== 'PENDING' && (
                <Box sx={{ width: '100%', mb: 1 }}>
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      color: 'warning.main',
                      display: 'block',
                      textAlign: 'center',
                      bgcolor: 'warning.lighter',
                      p: 1,
                      borderRadius: 1,
                    }}
                  >
                    ⚠️ ویرایش فقط برای ماموریت‌های با وضعیت &ldquo;در انتظار&rdquo; امکان‌پذیر است
                  </Typography>
                </Box>
              )}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                {activeStep > 0 && (
                  <Button
                    onClick={handleBack}
                    variant="outlined"
                    sx={{
                      color: '#800020',
                      borderColor: '#800020',
                      '&:hover': {
                        borderColor: '#600010',
                        bgcolor: 'rgba(128, 0, 32, 0.05)',
                      },
                    }}
                  >
                    قبلی
                  </Button>
                )}
                {activeStep < availableSteps.length - 1 ? (
                  <Button
                    key="next"
                    type="button"
                    onClick={handleNext}
                    variant="outlined"
                    sx={{
                      color: '#800020',
                      borderColor: '#800020',
                      '&:hover': {
                        borderColor: '#600010',
                        bgcolor: 'rgba(128, 0, 32, 0.05)',
                      },
                    }}
                  >
                    بعدی
                  </Button>
                ) : (
                  <Button
                    key="submit"
                    type="submit"
                    variant="contained"
                    disabled={
                      isUpdating || 
                      isLoadingMission || 
                      (isProvider && mission?.status !== 'PENDING')
                    }
                    sx={{
                      bgcolor: '#800020',
                      '&:hover': {
                        bgcolor: '#600010',
                      },
                    }}
                  >
                    {isUpdating || isLoadingMission ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : (
                      'ذخیره'
                    )}
                  </Button>
                )}
              </Box>
              <Button
                onClick={handleClose}
                variant="outlined"
                sx={{
                  color: '#800020',
                  borderColor: '#800020',
                  '&:hover': {
                    borderColor: '#600010',
                    bgcolor: 'rgba(128, 0, 32, 0.05)',
                  },
                }}
              >
                انصراف
              </Button>
              </Box>
            </DialogActions>
          </>
        )}
      </form>
    </Dialog>
  );
}
