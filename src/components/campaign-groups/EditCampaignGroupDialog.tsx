"use client";

import { useEffect } from "react";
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
import { closeEditCampaignGroupDialog } from "@/store/actions";
import { useGetCampaignGroupQuery, useUpdateCampaignGroupMutation } from "@/store/api/campaigns";
import { toast } from "sonner";
import { getReadableError } from "@/utils/errors/appErrors";
import { SYSTEM_ERRORS } from "@/utils/errors/registry";
import { UpdateCampaignGroupRequest } from "@/interfaces/campaign";
import {
  campaignGroupFormSchema,
  getCampaignGroupFormDefaultValues,
  type CampaignGroupFormData,
} from "./schemas/campaignGroupFormSchema";

export default function EditCampaignGroupDialog() {
  const dispatch = useAppDispatch();
  const { editDialogOpen, selectedCampaignGroup } = useAppSelector((state) => state.campaignGroups);

  const { data: campaignGroup, isLoading: isLoadingCampaignGroup } = useGetCampaignGroupQuery(selectedCampaignGroup || '', {
    skip: !selectedCampaignGroup,
  });

  const [updateCampaignGroup, { isLoading: isUpdating }] = useUpdateCampaignGroupMutation();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CampaignGroupFormData>({
    resolver: zodResolver(campaignGroupFormSchema),
    defaultValues: getCampaignGroupFormDefaultValues(),
  });

  // Load campaign group data into form
  useEffect(() => {
    if (campaignGroup) {
      reset({
        title: campaignGroup.title || '',
        description: campaignGroup.description || '',
      });
    }
  }, [campaignGroup, reset]);

  // Reset form when dialog closes
  useEffect(() => {
    if (!editDialogOpen) {
      reset();
    }
  }, [editDialogOpen, reset]);

  const handleClose = () => {
    dispatch(closeEditCampaignGroupDialog());
    reset();
  };

  const onSubmit: SubmitHandler<CampaignGroupFormData> = async (data) => {
    if (!selectedCampaignGroup) return;

    try {
      const campaignGroupData: UpdateCampaignGroupRequest = {
        title: data.title,
        description: data.description,
      };

      await updateCampaignGroup({
        id: selectedCampaignGroup,
        data: campaignGroupData,
      }).unwrap();

      toast.success("گروه کمپین با موفقیت بروزرسانی شد");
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
            ویرایش گروه کمپین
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

        {isLoadingCampaignGroup ? (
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
                      label="عنوان"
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
                      rows={4}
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
                disabled={isUpdating || isLoadingCampaignGroup}
                sx={{
                  bgcolor: "#800020",
                  "&:hover": {
                    bgcolor: "#600010",
                  },
                }}
              >
                {isUpdating || isLoadingCampaignGroup ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  "ذخیره"
                )}
              </Button>
            </DialogActions>
          </>
        )}
      </form>
    </Dialog>
  );
}

