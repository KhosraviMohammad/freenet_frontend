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
    // Check if mission status is CHECKED
    const isChecked = mission?.status === 'CHECKED';
    const disabledFields = isChecked
      ? [
          'isConditionable',
          'missionContextConditionId',
          'missionOperationId',
          'missionConditionValue',
          'isMarketingSelection',
          'userGroupIds',
          'isRepetition',
          'isScheduling',
          'isDefault',
          'startTime',
          'endTime',
          'typeId',
          'view',
        ]
      : [];

    try {
      if (step === 0) {
        // Build basicData and fields to omit
        // Note: view is not in basicInfoStepSchema, so we don't include it here
        const basicData: any = {
          title: formData.title,
          description: formData.description,
          targetDescription: formData.targetDescription,
          missionTargetTypeId: formData.missionTargetTypeId,
          pointId: formData.pointId,
          suplayerId: formData.suplayerId,
        };
        const fieldsToOmit: string[] = [];
        const fieldsToTrigger: (keyof CreateMissionFormData)[] = ['title', 'description', 'targetDescription'];
        
        // Only include typeId if not disabled
        if (!disabledFields.includes('typeId')) {
          basicData.typeId = formData.typeId;
          fieldsToTrigger.push('typeId');
        } else {
          fieldsToOmit.push('typeId');
        }
        
        // Create a schema without disabled fields
        // Only omit fields that exist in basicInfoStepSchema (typeId is the only one that can be disabled)
        if (fieldsToOmit.length > 0) {
          const omitObject = fieldsToOmit.reduce((acc, field) => {
            acc[field] = true;
            return acc;
          }, {} as Record<string, true>);
          const modifiedSchema = basicInfoStepSchema.omit(omitObject as any);
          await modifiedSchema.parseAsync(basicData);
        } else {
          await basicInfoStepSchema.parseAsync(basicData);
        }
        
        return await trigger(fieldsToTrigger);
      } else if (step === 1) {
        // Build configData with only non-disabled fields
        const configData: any = {};
        const fieldsToOmit: string[] = [];
        
        // Only include disabled fields if they're not disabled
        if (!disabledFields.includes('isDefault')) {
          configData.isDefault = formData.isDefault;
        } else {
          fieldsToOmit.push('isDefault');
        }
        if (!disabledFields.includes('isRepetition')) {
          configData.isRepetition = formData.isRepetition;
        } else {
          fieldsToOmit.push('isRepetition');
        }
        if (!disabledFields.includes('isScheduling')) {
          configData.isScheduling = formData.isScheduling;
        } else {
          fieldsToOmit.push('isScheduling');
        }
        if (!disabledFields.includes('startTime')) {
          configData.startTime = formData.startTime;
        } else {
          fieldsToOmit.push('startTime');
        }
        if (!disabledFields.includes('endTime')) {
          configData.endTime = formData.endTime;
        } else {
          fieldsToOmit.push('endTime');
        }
        if (!disabledFields.includes('isConditionable')) {
          configData.isConditionable = formData.isConditionable;
        } else {
          fieldsToOmit.push('isConditionable');
        }
        if (!disabledFields.includes('missionContextConditionId')) {
          configData.missionContextConditionId = formData.missionContextConditionId;
        } else {
          fieldsToOmit.push('missionContextConditionId');
        }
        if (!disabledFields.includes('missionOperationId')) {
          configData.missionOperationId = formData.missionOperationId;
        } else {
          fieldsToOmit.push('missionOperationId');
        }
        if (!disabledFields.includes('missionConditionValue')) {
          configData.missionConditionValue = formData.missionConditionValue;
        } else {
          fieldsToOmit.push('missionConditionValue');
        }
        if (!disabledFields.includes('isMarketingSelection')) {
          configData.isMarketingSelection = formData.isMarketingSelection;
        } else {
          fieldsToOmit.push('isMarketingSelection');
        }
        if (!disabledFields.includes('userGroupIds')) {
          configData.userGroupIds = formData.userGroupIds;
        } else {
          fieldsToOmit.push('userGroupIds');
        }
        
        // Only include view if not disabled
        if (!disabledFields.includes('view')) {
          configData.view = formData.view;
        } else {
          fieldsToOmit.push('view');
        }
        
        // Create a schema without disabled fields
        if (fieldsToOmit.length > 0) {
          const omitObject = fieldsToOmit.reduce((acc, field) => {
            acc[field] = true;
            return acc;
          }, {} as Record<string, true>);
          const modifiedSchema = configStepSchema.omit(omitObject as any);
          await modifiedSchema.parseAsync(configData);
        } else {
          await configStepSchema.parseAsync(configData);
        }
        
        const allFields: (keyof CreateMissionFormData)[] = [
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
        ];
        const fieldsToTrigger = allFields.filter(
          (field) => !disabledFields.includes(field as string)
        );
        return await trigger(fieldsToTrigger);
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
          // Skip validation errors for disabled fields
          if (!disabledFields.includes(path as string)) {
            setValue(path, formData[path], { shouldValidate: true });
          }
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

    // Check if mission status is CHECKED
    const isChecked = mission?.status === 'CHECKED';

    try {
      const missionData: UpdateMissionRequest = {
        title: data.title,
        description: data.description,
        targetDescription: data.targetDescription,
        missionTargetTypeId: data.missionTargetTypeId || undefined,
        pointId: data.pointId || undefined,
        suplayerId: data.suplayerId || undefined,
        media: data.media,
        // Only include these fields if mission is not CHECKED
        ...(!isChecked && {
          typeId: data.typeId,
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
        }),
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

    // Check if mission status is CHECKED
    const isChecked = mission?.status === 'CHECKED';

    if (currentStepName === 'اطلاعات پایه') {
      return (
        <MissionBasicInfoStep
          control={control}
          errors={errors}
          pointId={mission?.pointId}
          suplayerId={mission?.suplayerId}
          disabledFields={isChecked ? ['typeId'] : []}
        />
      );
    }

    if (currentStepName === 'تنظیمات') {
      return (
        <MissionConfigStep
          control={control}
          errors={errors}
          disabledFields={
            isChecked
              ? [
                  'isConditionable',
                  'missionContextConditionId',
                  'missionOperationId',
                  'missionConditionValue',
                  'isMarketingSelection',
                  'userGroupIds',
                  'isRepetition',
                  'isScheduling',
                  'isDefault',
                  'startTime',
                  'endTime',
                  'view',
                ]
              : []
          }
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
                justifyContent: 'space-between',
              }}
            >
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
                    disabled={isUpdating || isLoadingMission}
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
            </DialogActions>
          </>
        )}
      </form>
    </Dialog>
  );
}
