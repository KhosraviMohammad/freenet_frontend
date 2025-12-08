"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  IconButton,
  CircularProgress,
  Grid,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { closeViewCampaignDialog } from "@/store/actions";
import { useGetCampaignQuery } from "@/store/api/campaigns";
import { useGetMissionsQuery } from "@/store/api/missions";
import { formatPersianDate } from "@/utils/persian-date";
import { STATUS_COLORS, getStatusLabel } from "@/constants/campaignStatus";
import {
  Assignment,
  CalendarToday,
  Description,
  Group,
  Info,
  Visibility,
} from "@mui/icons-material";
import ViewMissionDetailsDialog from "./ViewMissionDetailsDialog";
import { Mission } from "@/interfaces/mission";

export default function ViewCampaignDialog() {
  const dispatch = useAppDispatch();
  const { viewDialogOpen, selectedCampaign } = useAppSelector(
    (state) => state.campaigns
  );

  const [missionDetailsOpen, setMissionDetailsOpen] = useState(false);
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);

  // Fetch campaign details if we have an ID
  const { data: campaign, isLoading: isLoadingCampaign } = useGetCampaignQuery(
    selectedCampaign || "",
    {
      skip: !selectedCampaign,
    }
  );

  // Fetch missions for this campaign
  const { data: missionsResponse, isLoading: isLoadingMissions } =
    useGetMissionsQuery(
      { campaignId: selectedCampaign || "" },
      {
        skip: !selectedCampaign,
      }
    );

  const missions = missionsResponse?.data || [];

  const handleClose = () => {
    dispatch(closeViewCampaignDialog());
  };

  const handleViewMissionDetails = (mission: Mission) => {
    setSelectedMission(mission);
    setMissionDetailsOpen(true);
  };

  const handleCloseMissionDetails = () => {
    setMissionDetailsOpen(false);
    setSelectedMission(null);
  };

  if (!viewDialogOpen) return null;

  return (
    <>
      <Dialog
        open={viewDialogOpen}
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
            جزئیات کمپین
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
          sx={{
            pt: 3,
            overflowY: "auto",
            flex: 1,
            minHeight: 0,
          }}
        >
          {isLoadingCampaign ? (
            <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
              <CircularProgress />
            </Box>
          ) : campaign ? (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {/* Basic Info Section */}
              <Box>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
                >
                  <Info color="primary" />
                  <Typography variant="h6" fontWeight="bold">
                    اطلاعات پایه
                  </Typography>
                </Box>
                <Grid container spacing={2}>
                <Grid size={12}>
                    <Typography variant="subtitle2" color="text.secondary">
                      عنوان
                    </Typography>
                    <Typography variant="body1" fontWeight="medium">
                      {campaign.title || "-"}
                    </Typography>
                  </Grid>
                <Grid size={12}>
                    <Typography variant="subtitle2" color="text.secondary">
                      وضعیت
                    </Typography>
                    <Chip
                      label={getStatusLabel(campaign.status)}
                      color={STATUS_COLORS[campaign.status]}
                      size="small"
                      sx={{ mt: 0.5 }}
                    />
                  </Grid>
                <Grid size={12}>
                    <Typography variant="subtitle2" color="text.secondary">
                      توضیحات
                    </Typography>
                    <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
                      {campaign.description || "-"}
                    </Typography>
                  </Grid>
                </Grid>
              </Box>

              <Divider />

              {/* Dates & Group Section */}
              <Box>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
                >
                  <CalendarToday color="primary" />
                  <Typography variant="h6" fontWeight="bold">
                    زمان‌بندی و گروه‌بندی
                  </Typography>
                </Box>
                <Grid container spacing={2}>
                <Grid size={12}>
                    <Typography variant="subtitle2" color="text.secondary">
                      تاریخ شروع
                    </Typography>
                    <Typography variant="body1">
                      {formatPersianDate(campaign.startAtDate)}
                    </Typography>
                  </Grid>
                <Grid size={12}>
                    <Typography variant="subtitle2" color="text.secondary">
                      تاریخ پایان
                    </Typography>
                    <Typography variant="body1">
                      {formatPersianDate(campaign.endAtDate)}
                    </Typography>
                  </Grid>
                <Grid size={12}>
                    <Typography variant="subtitle2" color="text.secondary">
                      گروه
                    </Typography>
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                    >
                      <Group fontSize="small" color="action" />
                      <Typography variant="body1">
                        {campaign.group?.title || "-"}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Box>

              <Divider />

              {/* Missions Section */}
              <Box>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
                >
                  <Assignment color="primary" />
                  <Typography variant="h6" fontWeight="bold">
                    ماموریت‌ها
                  </Typography>
                </Box>

                {isLoadingMissions ? (
                  <Box sx={{ display: "flex", justifyContent: "center", p: 2 }}>
                    <CircularProgress size={24} />
                  </Box>
                ) : missions.length > 0 ? (
                  <List sx={{ bgcolor: "background.default", borderRadius: 1 }}>
                    {missions.map((mission, index) => (
                      <ListItem
                        key={mission.id}
                        divider={index < missions.length - 1}
                        sx={{ px: 2, py: 1.5 }}
                        secondaryAction={
                          <Button
                            variant="outlined"
                            size="small"
                            startIcon={<Visibility />}
                            onClick={() => handleViewMissionDetails(mission)}
                            sx={{
                              color: "#0288d1",
                              borderColor: "#0288d1",
                              "&:hover": {
                                borderColor: "#01579b",
                                bgcolor: "rgba(2, 136, 209, 0.05)",
                              },
                            }}
                          >
                            مشاهده جزئیات
                          </Button>
                        }
                      >
                        <ListItemIcon>
                          <Assignment color="action" />
                        </ListItemIcon>
                        <ListItemText
                          primary={mission.title}
                          secondary={
                            <Box
                              component="span"
                              sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 0.5,
                                mt: 0.5,
                              }}
                            >
                              <Typography
                                variant="caption"
                                component="span"
                                color="text.secondary"
                              >
                                {mission.description
                                  ? mission.description.length > 100
                                    ? mission.description.substring(0, 100) +
                                      "..."
                                    : mission.description
                                  : "بدون توضیحات"}
                              </Typography>
                              <Box
                                component="span"
                                sx={{
                                  display: "flex",
                                  gap: 1,
                                  alignItems: "center",
                                }}
                              >
                                <Chip
                                  label={mission.type?.name || "نوع نامشخص"}
                                  size="small"
                                  variant="outlined"
                                  sx={{ height: 20, fontSize: "0.7rem" }}
                                />
                              </Box>
                            </Box>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Typography
                    color="text.secondary"
                    variant="body2"
                    align="center"
                    sx={{ py: 2 }}
                  >
                    هیچ ماموریتی برای این کمپین یافت نشد.
                  </Typography>
                )}
              </Box>
            </Box>
          ) : (
            <Typography color="error" align="center">
              خطا در دریافت اطلاعات کمپین
            </Typography>
          )}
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
          }}
        >
          <Button
            onClick={handleClose}
            variant="contained"
            sx={{
              bgcolor: "#800020",
              "&:hover": {
                bgcolor: "#600010",
              },
            }}
          >
            بستن
          </Button>
        </DialogActions>
      </Dialog>

      <ViewMissionDetailsDialog
        open={missionDetailsOpen}
        onClose={handleCloseMissionDetails}
        mission={selectedMission}
      />
    </>
  );
}
