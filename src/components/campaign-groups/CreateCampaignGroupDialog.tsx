"use client";

import { useEffect, useRef } from "react";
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
import { closeCreateCampaignGroupDialog } from "@/store/actions";
import { useCreateCampaignGroupMutation } from "@/store/api/campaigns";
import { toast } from "sonner";
import { getReadableError } from "@/utils/errors/appErrors";
import { SYSTEM_ERRORS } from "@/utils/errors/registry";
import { CreateCampaignGroupRequest } from "@/interfaces/campaign";
import {
  campaignGroupFormSchema,
  getCampaignGroupFormDefaultValues,
  type CampaignGroupFormData,
} from "./schemas/campaignGroupFormSchema";

export default function CreateCampaignGroupDialog() {
  const dispatch = useAppDispatch();
  const { createDialogOpen } = useAppSelector((state) => state.campaignGroups);
  const dialogContentRef = useRef<HTMLDivElement>(null);
  const [createCampaignGroup, { isLoading: isCreating }] =
    useCreateCampaignGroupMutation();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CampaignGroupFormData>({
    resolver: zodResolver(campaignGroupFormSchema),
    defaultValues: getCampaignGroupFormDefaultValues(),
  });

  // Reset form when dialog closes
  useEffect(() => {
    if (!createDialogOpen) {
      reset();
    }
  }, [createDialogOpen, reset]);

  const handleClose = () => {
    dispatch(closeCreateCampaignGroupDialog());
    reset();
  };

  const onSubmit: SubmitHandler<CampaignGroupFormData> = async (data) => {
    try {
      const campaignGroupData: CreateCampaignGroupRequest = {
        title: data.title,
        description: data.description,
      };

      await createCampaignGroup(campaignGroupData).unwrap();

      toast.success("گروه کمپین با موفقیت ایجاد شد");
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
            افزودن گروه کمپین جدید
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

