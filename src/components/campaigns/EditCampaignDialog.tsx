"use client";

import { useEffect, useRef } from "react";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  CircularProgress,
  Typography,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { closeEditCampaignDialog } from "@/store/actions";
import { useGetCampaignQuery, useUpdateCampaignMutation } from "@/store/api/campaigns";
import { toast } from "sonner";
import { getReadableError } from "@/utils/errors/appErrors";
import { SYSTEM_ERRORS } from "@/utils/errors/registry";
import { UpdateCampaignRequest } from "@/interfaces/campaign";
import { usePermissions } from "@/hooks/usePermissions";
import { authService } from "@/services/auth";
import {
  campaignFormSchema,
  getCampaignFormDefaultValues,
  type CampaignFormData,
} from "./schemas/campaignFormSchema";
import PersianDatePicker from "@/components/global/PersianDatePicker";
import SearchableAutocomplete from "@/components/global/SearchableAutocomplete";
import SupplierAutocomplete from "@/components/global/SupplierAutocomplete";
import { useGetCampaignGroupsQuery } from "@/store/api/campaigns";
import MissionAutocomplete from "./MissionAutocomplete";

export default function EditCampaignDialog() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { editDialogOpen, selectedCampaign } = useAppSelector((state) => state.campaigns);
  const permission = usePermissions();
  const isContentProvider = permission?.role === "CONTENT_PROVIDER";

  const { data: campaign, isLoading: isLoadingCampaign } = useGetCampaignQuery(selectedCampaign || '', {
    skip: !selectedCampaign,
  });

  const [updateCampaign, { isLoading: isUpdating }] = useUpdateCampaignMutation();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
    setValue,
  } = useForm<CampaignFormData>({
    resolver: zodResolver(campaignFormSchema),
    defaultValues: getCampaignFormDefaultValues(),
  });

  const suplayerId = watch("suplayerId");
  const missionIds = watch("missionIds");

  // Track previous suplayerId to detect changes
  const prevSuplayerIdRef = useRef<string | undefined>(undefined);

  // Load campaign data into form
  useEffect(() => {
    if (campaign) {
      const userId = isContentProvider ? authService.getUserId() : undefined;
      reset({
        title: campaign.title || '',
        description: campaign.description || '',
        startAtDate: campaign.startAtDate || '',
        endAtDate: campaign.endAtDate || '',
        groupId: campaign.groupId || '',
        suplayerId: campaign.suplayerId || '',
        missionIds: [], // Will be loaded separately if needed
      });
      // Set initial suplayerId ref
      prevSuplayerIdRef.current = isContentProvider && userId ? userId : (campaign.suplayerId || undefined);
    }
  }, [campaign, reset, isContentProvider]);

  // Reset ref when dialog closes
  useEffect(() => {
    if (!editDialogOpen) {
      prevSuplayerIdRef.current = undefined;
    }
  }, [editDialogOpen]);

  // Clear missionIds when suplayerId changes
  useEffect(() => {
    // If suplayerId changed (not just set for the first time), clear missions
    if (prevSuplayerIdRef.current !== undefined && prevSuplayerIdRef.current !== suplayerId) {
      if (missionIds && missionIds.length > 0) {
        setValue("missionIds", []);
      }
    }
    // Update the ref to track current suplayerId
    prevSuplayerIdRef.current = suplayerId;
  }, [suplayerId, missionIds, setValue]);

  // Reset form when dialog closes
  useEffect(() => {
    if (!editDialogOpen) {
      reset();
    }
  }, [editDialogOpen, reset]);

  const handleClose = () => {
    dispatch(closeEditCampaignDialog());
    reset();
  };

  const onSubmit: SubmitHandler<CampaignFormData> = async (data) => {
    if (!selectedCampaign) return;

    try {
      const campaignData: UpdateCampaignRequest = {
        title: data.title,
        description: data.description || undefined,
        startAtDate: data.startAtDate,
        endAtDate: data.endAtDate,
        groupId: data.groupId || undefined,
        suplayerId: data.suplayerId || undefined,
        missionIds: data.missionIds && data.missionIds.length > 0 ? data.missionIds : undefined,
      };

      await updateCampaign({
        id: selectedCampaign,
        data: campaignData,
      }).unwrap();

      toast.success("کمپین با موفقیت بروزرسانی شد");
      handleClose();
    } catch (error) {
      const errorMessage = getReadableError(error);
      toast.error(errorMessage || SYSTEM_ERRORS.UNKNOWN.message);
    }
  };

  return (
    <Dialog
      open={editDialogOpen}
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
            ویرایش کمپین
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

        {isLoadingCampaign ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress size={32} />
          </Box>
        ) : (
          <>
            <DialogContent
              sx={{
                pt: 3,
                overflowY: "auto",
                flex: 1,
                minHeight: 0,
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <Controller
                  name="title"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="عنوان *"
                      variant="outlined"
                      fullWidth
                      size="small"
                      error={!!errors.title}
                      helperText={errors.title?.message}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 1,
                        },
                      }}
                    />
                  )}
                />

                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="توضیحات"
                      variant="outlined"
                      fullWidth
                      multiline
                      rows={3}
                      size="small"
                      error={!!errors.description}
                      helperText={errors.description?.message}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 1,
                        },
                      }}
                    />
                  )}
                />

                <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", md: "row" } }}>
                  <Box sx={{ flex: 1 }}>
                    <Controller
                      name="startAtDate"
                      control={control}
                      render={({ field }) => (
                        <PersianDatePicker
                          label="تاریخ شروع *"
                          value={field.value}
                          onChange={(value) => field.onChange(value)}
                          required
                          error={!!errors.startAtDate}
                          helperText={errors.startAtDate?.message}
                        />
                      )}
                    />
                  </Box>

                  <Box sx={{ flex: 1 }}>
                    <Controller
                      name="endAtDate"
                      control={control}
                      render={({ field }) => (
                        <PersianDatePicker
                          label="تاریخ پایان *"
                          value={field.value}
                          onChange={(value) => field.onChange(value)}
                          required
                          error={!!errors.endAtDate}
                          helperText={errors.endAtDate?.message}
                        />
                      )}
                    />
                  </Box>
                </Box>

                <Controller
                  name="groupId"
                  control={control}
                  render={({ field }) => {
                    const useGroupsQuery = (params?: { search?: string; limit?: number }) => {
                      const result = useGetCampaignGroupsQuery();
                      return {
                        data: result.data ? { data: result.data } : undefined,
                        isLoading: result.isLoading,
                        error: result.error,
                      };
                    };
                    return (
                      <SearchableAutocomplete<{ id: string; title: string }>
                        useQuery={useGroupsQuery}
                        getOptionLabel={(option) => option.title || ""}
                        isOptionEqualToValue={(option, value) => option.id === value.id}
                        valueId={field.value || null}
                        onChange={(value) => field.onChange(value?.id || "")}
                        label="گروه کمپین"
                        searchPlaceholder="جستجوی گروه..."
                        noOptionsText="گروهی یافت نشد"
                        loadingText="در حال بارگذاری..."
                        limit={100}
                        fullWidth
                      />
                    );
                  }}
                />
                {
                  !isContentProvider && 
                  <Controller
                  name="suplayerId"
                  control={control}
                  render={({ field }) => (
                    <SupplierAutocomplete
                      valueId={field.value || null}
                      onChange={(valueId) => field.onChange(valueId || "")}
                      error={!!errors.suplayerId}
                      helperText={errors.suplayerId?.message}
                      initialId={campaign?.suplayerId}
                    />
                  )}
                />
                }
                

                <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                  <Controller
                    name="missionIds"
                    control={control}
                    render={({ field }) => (
                      <MissionAutocomplete
                        value={field.value || []}
                        campaignId={selectedCampaign}
                        onChange={field.onChange}
                        suplayerId={suplayerId}
                        disabled={!suplayerId && !isContentProvider}
                      />
                    )}
                  />
                  {missionIds && missionIds.length > 0 && (
                    <Button
                      variant="outlined"
                      startIcon={<VisibilityIcon />}
                      onClick={() => {
                        const idsParam = missionIds.join(',');
                        router.push(`/admin/mission?ids=${idsParam}`);
                      }}
                      size="small"
                      sx={{
                        alignSelf: "flex-start",
                        color: "#800020",
                        borderColor: "#800020",
                        "&:hover": {
                          borderColor: "#600010",
                          bgcolor: "rgba(128, 0, 32, 0.05)",
                        },
                      }}
                    >
                      مشاهده ماموریت‌ها
                    </Button>
                  )}
                </Box>
              </Box>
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
                flexDirection: "column",
                gap: 1,
              }}
            >
              {isContentProvider && campaign?.status !== 'PENDING' && (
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
                    ⚠️ ویرایش فقط برای کمپین‌های با وضعیت &ldquo;در انتظار&rdquo; امکان‌پذیر است
                  </Typography>
                </Box>
              )}
              <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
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
              <Button
                type="submit"
                variant="contained"
                disabled={
                  isUpdating || 
                  isLoadingCampaign || 
                  (isContentProvider && campaign?.status !== 'PENDING')
                }
                sx={{
                  bgcolor: "#800020",
                  "&:hover": {
                    bgcolor: "#600010",
                  },
                }}
              >
                {isUpdating || isLoadingCampaign ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  "ذخیره"
                )}
              </Button>
              </Box>
            </DialogActions>
          </>
        )}
      </form>
    </Dialog>
  );
}

