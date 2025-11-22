"use client";

import { useState, useEffect } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { closeCreateMissionDialog } from "@/store/actions";
import {
  useCreateMissionMutation,
  useGetMissionConfigsQuery,
} from "@/store/api/missions";
import { toast } from "sonner";
import { getReadableError } from "@/utils/errors/appErrors";
import { SYSTEM_ERRORS } from "@/utils/errors/registry";
import { CreateMissionRequest } from "@/interfaces/mission";
import {
  createMissionFormSchema,
  basicInfoStepSchema,
  configStepSchema,
  mediaStepSchema,
  getMissionFormDefaultValues,
  type CreateMissionFormData,
} from "./schemas/missionFormSchema";
import { z } from "zod";
import MissionBasicInfoStep from "./steps/MissionBasicInfoStep";
import MissionConfigStep from "./steps/MissionConfigStep";
import MissionMediaStep from "./steps/MissionMediaStep";

const steps = ["اطلاعات پایه", "تنظیمات", "رسانه"];

export default function CreateMissionDialog() {
  const dispatch = useAppDispatch();
  const { createDialogOpen } = useAppSelector((state) => state.missions);
  const [activeStep, setActiveStep] = useState(0);

  const [createMission, { isLoading: isCreating }] = useCreateMissionMutation();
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

  const selectedTypeId = watch("typeId");

  // Reset conditional fields when typeId changes
  useEffect(() => {
    if (selectedTypeId) {
      setValue("isConditionable", false);
      setValue("missionContextConditionId", "");
      setValue("missionOperationId", "");
      setValue("missionConditionValue", 0);
    }
  }, [selectedTypeId, setValue]);

  // Reset form when dialog closes
  useEffect(() => {
    if (!createDialogOpen) {
      reset();
      setActiveStep(0);
    }
  }, [createDialogOpen, reset]);

  const handleClose = () => {
    dispatch(closeCreateMissionDialog());
    reset();
    setActiveStep(0);
  };

  const validateStep = async (
    step: number,
    formData: CreateMissionFormData
  ): Promise<boolean> => {
    try {
      if (step === 0) {
        // Validate basic info step with its schema
        const basicData = {
          title: formData.title,
          description: formData.description,
          targetDescription: formData.targetDescription,
          typeId: formData.typeId,
          missionTargetTypeId: formData.missionTargetTypeId,
          pointId: formData.pointId,
          suplayerId: formData.suplayerId,
          view: formData.view,
        };
        await basicInfoStepSchema.parseAsync(basicData);
        // Also trigger react-hook-form validation to show errors
        return await trigger([
          "title",
          "typeId",
          "description",
          "targetDescription",
          "view",
        ]);
      } else if (step === 1) {
        // Validate config step with its schema
        const configData = {
          isDefault: formData.isDefault,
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
        // Also trigger react-hook-form validation to show errors
        return await trigger([
          "isDefault",
          "isRepetition",
          "isScheduling",
          "startTime",
          "endTime",
          "isConditionable",
          "missionContextConditionId",
          "missionOperationId",
          "missionConditionValue",
          "isMarketingSelection",
          "userGroupIds",
        ]);
      } else if (step === 2) {
        // Validate media step with its schema
        const mediaData = {
          media: formData.media,
        };
        await mediaStepSchema.parseAsync(mediaData);
        // Also trigger react-hook-form validation to show errors
        return await trigger(["media"]);
      }
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Set errors in react-hook-form
        error.issues.forEach((issue: z.ZodIssue) => {
          const path = issue.path.join(".") as keyof CreateMissionFormData;
          setValue(path, formData[path], { shouldValidate: true });
        });
        // Trigger validation to show errors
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
    try {
      const missionData: CreateMissionRequest = {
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

      await createMission(missionData).unwrap();

      toast.success("ماموریت با موفقیت ایجاد شد");
      handleClose();
    } catch (error) {
      const errorMessage = getReadableError(error);
      toast.error(errorMessage || SYSTEM_ERRORS.UNKNOWN.message);
    }
  };

  const getAvailableSteps = () => {
    // Always return all steps regardless of mission type
    return steps;
  };

  const renderStepContent = () => {
    const availableSteps = getAvailableSteps();
    const currentStepIndex = availableSteps.findIndex(
      (_, index) => index === activeStep
    );
    const currentStepName = availableSteps[currentStepIndex];

    if (currentStepName === "اطلاعات پایه") {
      return <MissionBasicInfoStep control={control} errors={errors} />;
    }

    if (currentStepName === "تنظیمات") {
      return (
        <MissionConfigStep
          control={control}
          errors={errors}
          triggerValidation={async () => {
            return await trigger([
              "isDefault",
              "isRepetition",
              "isScheduling",
              "startTime",
              "endTime",
              "isConditionable",
              "missionContextConditionId",
              "missionOperationId",
              "missionConditionValue",
              "isMarketingSelection",
              "userGroupIds",
            ]);
          }}
        />
      );
    }

    if (currentStepName === "رسانه") {
      return (
        <MissionMediaStep
          control={control}
          errors={errors}
          watch={watch}
          setValue={setValue}
          triggerValidation={async () => {
            return await trigger(["media"]);
          }}
        />
      );
    }

    return null;
  };

  const availableSteps = getAvailableSteps();

  return (
    <Dialog
      open={createDialogOpen}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          maxHeight: "90vh",
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ display: "flex", flexDirection: "column", height: "100%" }}
      >
        <DialogTitle
          sx={{
            pb: 2,
            borderBottom: 1,
            borderColor: "divider",
            position: "sticky",
            top: 0,
            bgcolor: "background.paper",
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography component="span" variant="h6" fontWeight="bold">
            افزودن ماموریت جدید
          </Typography>
          <IconButton
            onClick={handleClose}
            size="small"
            sx={{
              color: "text.secondary",
              "&:hover": {
                bgcolor: "action.hover",
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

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
            overflowY: "auto",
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
            borderColor: "divider",
            position: "sticky",
            bottom: 0,
            bgcolor: "background.paper",
            zIndex: 1,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ display: "flex", gap: 1 }}>
            {activeStep > 0 && (
              <Button
                onClick={handleBack}
                variant="outlined"
                sx={{
                  color: "#800020",
                  borderColor: "#800020",
                  "&:hover": {
                    borderColor: "#600010",
                    bgcolor: "rgba(128, 0, 32, 0.05)",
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
                  color: "#800020",
                  borderColor: "#800020",
                  "&:hover": {
                    borderColor: "#600010",
                    bgcolor: "rgba(128, 0, 32, 0.05)",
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
                disabled={isCreating}
                sx={{
                  bgcolor: "#800020",
                  "&:hover": {
                    bgcolor: "#600010",
                  },
                }}
              >
                {isCreating ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  "ایجاد"
                )}
              </Button>
            )}
          </Box>
          <Button
            onClick={handleClose}
            variant="outlined"
            sx={{
              color: "#800020",
              borderColor: "#800020",
              "&:hover": {
                borderColor: "#600010",
                bgcolor: "rgba(128, 0, 32, 0.05)",
              },
            }}
          >
            انصراف
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
