"use client";

import { useState, useEffect } from "react";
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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Alert,
  Chip,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { closeStatusChangeCampaignDialog } from "@/store/actions";
import {
  useGetCampaignQuery,
  useUpdateCampaignStatusMutation,
} from "@/store/api/campaigns";
import { toast } from "sonner";
import {
  convertBusinessError,
  getReadableError,
} from "@/utils/errors/appErrors";
import { SYSTEM_ERRORS } from "@/utils/errors/registry";
import { CampaignStatus } from "@/interfaces/campaign";
import {
  STATUS_OPTIONS,
  STATUS_COLORS,
  getStatusLabel,
  getValidStatusTransitions,
} from "@/constants/campaignStatus";
import { CAMPAIGN_ERRORS } from "@/store/errors/campaign";

export default function ChangeCampaignStatusDialog() {
  const dispatch = useAppDispatch();
  const { statusChangeDialogOpen, selectedCampaign } = useAppSelector(
    (state) => state.campaigns
  );
  const [selectedStatus, setSelectedStatus] = useState<CampaignStatus | "">("");

  const { data: campaign, isLoading: isLoadingCampaign } = useGetCampaignQuery(
    selectedCampaign || "",
    {
      skip: !selectedCampaign,
    }
  );

  const [updateCampaignStatus, { isLoading: isUpdating }] =
    useUpdateCampaignStatusMutation();

  // Reset selected status when campaign changes
  useEffect(() => {
    if (campaign) {
      setSelectedStatus("");
    }
  }, [campaign]);

  // Reset when dialog closes
  useEffect(() => {
    if (!statusChangeDialogOpen) {
      setSelectedStatus("");
    }
  }, [statusChangeDialogOpen]);

  const handleClose = () => {
    dispatch(closeStatusChangeCampaignDialog());
    setSelectedStatus("");
  };

  const handleSubmit = async () => {
    if (!selectedCampaign || !selectedStatus || !campaign) return;

    const newStatus = selectedStatus as CampaignStatus;

    // Validate transition using state machine
    const validTransitions = getValidStatusTransitions(campaign.status);
    if (!validTransitions.includes(newStatus)) {
      toast.error(
        `تغییر وضعیت از "${getStatusLabel(
          campaign.status
        )}" به "${getStatusLabel(newStatus)}" مجاز نیست`
      );
      return;
    }

    try {
      await updateCampaignStatus({
        id: selectedCampaign,
        data: { status: newStatus },
      }).unwrap();

      toast.success("وضعیت کمپین با موفقیت تغییر کرد");
      handleClose();
    } catch (error) {
      const convertedError = convertBusinessError(error, CAMPAIGN_ERRORS);
      const errorMessage = getReadableError(convertedError || error);
      toast.error(errorMessage);
    }
  };

  if (!campaign && !isLoadingCampaign) {
    return null;
  }

  const validTransitions = campaign
    ? getValidStatusTransitions(campaign.status)
    : [];
  const canChangeStatus = validTransitions.length > 0;

  const getStatusBadge = (status: CampaignStatus) => {
    return (
      <Chip
        label={getStatusLabel(status)}
        color={STATUS_COLORS[status]}
        size="small"
        sx={{
          fontWeight: "medium",
          bgcolor: `${STATUS_COLORS[status]}.light`,
          color: `${STATUS_COLORS[status]}.main`,
        }}
      />
    );
  };

  return (
    <Dialog
      open={statusChangeDialogOpen}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
        },
      }}
    >
      <DialogTitle
        sx={{
          pb: 2,
          borderBottom: 1,
          borderColor: "divider",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography component="span" variant="h6" fontWeight="bold">
          تغییر وضعیت کمپین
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

      <DialogContent sx={{ pt: 3 }}>
        {isLoadingCampaign ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress size={32} />
          </Box>
        ) : campaign ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                کمپین:
              </Typography>
              <Typography variant="body1" fontWeight="medium">
                {campaign.title || "بدون عنوان"}
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Typography variant="body2" color="text.secondary">
                وضعیت فعلی:
              </Typography>
              {getStatusBadge(campaign.status)}
            </Box>

            {!canChangeStatus ? (
              <Alert severity="info">
                این کمپین در وضعیت نهایی است و نمی‌توان وضعیت آن را تغییر داد.
              </Alert>
            ) : (
              <FormControl fullWidth>
                <InputLabel>وضعیت جدید *</InputLabel>
                <Select
                  value={selectedStatus}
                  onChange={(e) =>
                    setSelectedStatus(e.target.value as CampaignStatus)
                  }
                  label="وضعیت جدید *"
                  disabled={isUpdating}
                >
                  {validTransitions.map((status) => {
                    const option = STATUS_OPTIONS.find(
                      (opt) => opt.value === status
                    );
                    return option ? (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ) : null;
                  })}
                </Select>
                {!selectedStatus && (
                  <FormHelperText>
                    لطفاً وضعیت جدید را انتخاب کنید
                  </FormHelperText>
                )}
              </FormControl>
            )}
          </Box>
        ) : null}
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          py: 2,
          borderTop: 1,
          borderColor: "divider",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Button
          onClick={handleClose}
          variant="outlined"
          disabled={isUpdating}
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
        {canChangeStatus && (
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={!selectedStatus || isUpdating || isLoadingCampaign}
            sx={{
              bgcolor: "#800020",
              "&:hover": {
                bgcolor: "#600010",
              },
            }}
          >
            {isUpdating ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              "تغییر وضعیت"
            )}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
