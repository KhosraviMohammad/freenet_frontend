"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { closeCreateCampaignDialog } from "@/store/actions";
import { useCreateCampaignMutation } from "@/store/api/campaigns";
import { toast } from "sonner";
import { getReadableError } from "@/utils/errors/appErrors";
import { SYSTEM_ERRORS } from "@/utils/errors/registry";
import { CreateCampaignRequest } from "@/interfaces/campaign";
import {
  campaignFormSchema,
  getCampaignFormDefaultValues,
  type CampaignFormData,
} from "./schemas/campaignFormSchema";
import PersianDatePicker from "@/components/global/PersianDatePicker";
import SearchableAutocomplete from "@/components/global/SearchableAutocomplete";
import { AdminProvider } from "@/interfaces/provider";
import { useGetAdminProvidersQuery } from "@/store/api/userManagement";
import { useGetCampaignGroupsQuery } from "@/store/api/campaigns";
import { useGetMissionsQuery } from "@/store/api/missions";
import { Mission } from "@/interfaces/mission";
import { Autocomplete, Chip } from "@mui/material";
import { useDebounce } from "@/hooks/useDebounce";

export default function CreateCampaignDialog() {
  const dispatch = useAppDispatch();
  const { createDialogOpen } = useAppSelector((state) => state.campaigns);
  const dialogContentRef = useRef<HTMLDivElement>(null);
  const [createCampaign, { isLoading: isCreating }] =
    useCreateCampaignMutation();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
  } = useForm<CampaignFormData>({
    resolver: zodResolver(campaignFormSchema),
    defaultValues: getCampaignFormDefaultValues(),
  });

  const startAtDate = watch("startAtDate");
  const endAtDate = watch("endAtDate");

  // Reset form when dialog closes
  useEffect(() => {
    if (!createDialogOpen) {
      reset();
    }
  }, [createDialogOpen, reset]);

  const handleClose = () => {
    dispatch(closeCreateCampaignDialog());
    reset();
  };

  const onSubmit: SubmitHandler<CampaignFormData> = async (data) => {
    try {
      const campaignData: CreateCampaignRequest = {
        title: data.title,
        description: data.description || undefined,
        startAtDate: data.startAtDate,
        endAtDate: data.endAtDate,
        groupId: data.groupId || undefined,
        suplayerId: data.suplayerId || undefined,
        missionIds:
          data.missionIds && data.missionIds.length > 0
            ? data.missionIds
            : undefined,
      };

      await createCampaign(campaignData).unwrap();

      toast.success("کمپین با موفقیت ایجاد شد");
      handleClose();
    } catch (error) {
      const errorMessage = getReadableError(error);
      toast.error(errorMessage || SYSTEM_ERRORS.UNKNOWN.message);
    }
  };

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
            افزودن کمپین جدید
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

        <DialogContent
          ref={dialogContentRef}
          sx={{
            pt: 3,
            overflowY: "inherit",
            flex: 1,
            minHeight: 0,
            position: "relative",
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

            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexDirection: { xs: "column", md: "row" },
              }}
            >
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
                const useGroupsQuery = (params?: {
                  search?: string;
                  limit?: number;
                }) => {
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
                    isOptionEqualToValue={(option, value) =>
                      option.id === value.id
                    }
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

            <Controller
              name="suplayerId"
              control={control}
              render={({ field }) => {
                return (
                  <SearchableAutocomplete<AdminProvider>
                    useQuery={useGetAdminProvidersQuery}
                    getOptionLabel={(option) =>
                      `${option.company_name} - ${option.user.name} ${option.user.family}`
                    }
                    isOptionEqualToValue={(option, value) =>
                      option.id === value.id
                    }
                    valueId={field.value || null}
                    onChange={(value) => field.onChange(value?.id || "")}
                    label="شناسه ساپلایر"
                    searchPlaceholder="جستجوی ساپلایر..."
                    noOptionsText="ساپلایری یافت نشد"
                    loadingText="در حال بارگذاری..."
                    limit={25}
                    fullWidth
                  />
                );
              }}
            />

            <Controller
              name="missionIds"
              control={control}
              render={({ field }) => {
                const [missionSearch, setMissionSearch] = useState("");
                const debouncedMissionSearch = useDebounce(missionSearch, 500);
                const { data: missionsData, isLoading: loadingMissions } =
                  useGetMissionsQuery({
                    title: debouncedMissionSearch || undefined,
                    limit: 100,
                  });
                const missions = missionsData?.data || [];

                // Get selected missions based on IDs
                const selectedMissions = missions.filter((m) =>
                  field.value?.includes(m.id)
                );

                return (
                  <Autocomplete
                    multiple
                    options={missions}
                    getOptionLabel={(option) => option.title || ""}
                    isOptionEqualToValue={(option, value) =>
                      option.id === value.id
                    }
                    value={selectedMissions}
                    onChange={(_, newValue) => {
                      field.onChange(newValue.map((m) => m.id));
                    }}
                    onInputChange={(_, newInputValue) => {
                      setMissionSearch(newInputValue);
                    }}
                    loading={loadingMissions}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="ماموریت‌ها (اختیاری)"
                        variant="outlined"
                        size="small"
                        placeholder="جستجو و انتخاب ماموریت..."
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: 1,
                          },
                        }}
                      />
                    )}
                    renderTags={(value, getTagProps) =>
                      value.map((option, index) => (
                        <Chip
                          {...getTagProps({ index })}
                          key={option.id}
                          label={option.title}
                          size="small"
                        />
                      ))
                    }
                    renderOption={(props, option) => (
                      <li {...props} key={option.id}>
                        {option.title || ""}
                      </li>
                    )}
                    fullWidth
                    noOptionsText="ماموریتی یافت نشد"
                    loadingText="در حال بارگذاری..."
                  />
                );
              }}
            />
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
            justifyContent: "space-between",
          }}
        >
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
        </DialogActions>
      </form>
    </Dialog>
  );
}
