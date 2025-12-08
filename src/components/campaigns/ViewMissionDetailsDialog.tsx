"use client";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  IconButton,
  Box,
  Grid,
  Chip,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useState } from "react";
import { Mission } from "@/interfaces/mission";
import { formatPersianDate } from "@/utils/persian-date";
import {
  useGetMyFilesQuery,
  useLazyGetPresignedUrlQuery,
} from "@/store/api/media";

interface ViewMissionDetailsDialogProps {
  open: boolean;
  onClose: () => void;
  mission: Mission | null;
}

export default function ViewMissionDetailsDialog({
  open,
  onClose,
  mission,
}: ViewMissionDetailsDialogProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const { data: filesData } = useGetMyFilesQuery(undefined, {
    skip: !mission?.media?.source || mission.type?.contentType === "link",
  });
  const [triggerGetPresignedUrl, { isLoading: isPreviewLoading }] =
    useLazyGetPresignedUrlQuery();

  if (!mission) return null;

  const isLinkType = mission.type?.contentType === "link";
  const mediaFile =
    !isLinkType && mission.media?.source && filesData?.files
      ? filesData.files.find((f) => f.id === mission.media!.source)
      : null;

  const handleOpenPreview = async () => {
    if (!mediaFile) return;
    try {
      const { publicUrl } = await triggerGetPresignedUrl({
        fileName: mediaFile.fileName,
      }).unwrap();
      setPreviewUrl(publicUrl);
      setPreviewOpen(true);
    } catch (error) {
      console.error("Failed to get presigned URL:", error);
    }
  };

  const handleClosePreview = () => {
    setPreviewOpen(false);
    setPreviewUrl(null);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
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
            جزئیات ماموریت
          </Typography>
          <IconButton
            onClick={onClose}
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
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <Grid container spacing={2}>
              <Grid size={12}>
                <Typography variant="subtitle2" color="text.secondary">
                  عنوان
                </Typography>
                <Typography variant="body1" fontWeight="medium">
                  {mission.title}
                </Typography>
              </Grid>

              <Grid size={12}>
                <Typography variant="subtitle2" color="text.secondary">
                  توضیحات
                </Typography>
                <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
                  {mission.description || "-"}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  نوع ماموریت
                </Typography>
                <Chip
                  label={mission.type?.name || "نامشخص"}
                  size="small"
                  variant="outlined"
                  sx={{ mt: 0.5 }}
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  وضعیت
                </Typography>
                <Typography variant="body1">{mission.status}</Typography>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  بودجه
                </Typography>
                <Typography variant="body1">
                  {mission.budget ? mission.budget.toLocaleString() : "-"}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  تعداد بازدید
                </Typography>
                <Typography variant="body1">
                  {mission.view ? mission.view.toLocaleString() : "0"}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  تاریخ شروع
                </Typography>
                <Typography variant="body1">
                  {mission.startTime
                    ? formatPersianDate(mission.startTime)
                    : "-"}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  تاریخ پایان
                </Typography>
                <Typography variant="body1">
                  {mission.endTime ? formatPersianDate(mission.endTime) : "-"}
                </Typography>
              </Grid>

              {mission.media && (
                <Grid size={12}>
                  <Typography variant="subtitle2" color="text.secondary">
                    فایل ضمیمه
                  </Typography>
                  {isLinkType ? (
                    <Typography variant="body1">
                      فرم: {mission.media.name || mission.media.source}
                    </Typography>
                  ) : mediaFile ? (
                    <Button
                      variant="outlined"
                      startIcon={<VisibilityIcon />}
                      onClick={handleOpenPreview}
                      disabled={isPreviewLoading}
                      sx={{ mt: 1 }}
                    >
                      {isPreviewLoading ? "در حال دریافت..." : "مشاهده فایل"}
                    </Button>
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      فایل در دسترس نیست
                    </Typography>
                  )}
                </Grid>
              )}
            </Grid>

            {mission.targetDescription && (
              <>
                <Divider />
                <Grid container spacing={2}>
                  <Grid size={12}>
                    <Typography variant="subtitle2" color="text.secondary">
                      توضیحات هدف
                    </Typography>
                    <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
                      {mission.targetDescription}
                    </Typography>
                  </Grid>
                </Grid>
              </>
            )}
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
          }}
        >
          <Button
            onClick={onClose}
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

      <Dialog
        open={previewOpen}
        onClose={handleClosePreview}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle
          sx={{
            m: 0,
            p: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          پیش‌نمایش فایل
          <IconButton
            aria-label="close"
            onClick={handleClosePreview}
            sx={{
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "200px",
            }}
          >
            {previewUrl &&
              mediaFile &&
              (mediaFile.mimeType.startsWith("image/") ? (
                <img
                  src={previewUrl}
                  alt={mediaFile.originalName}
                  style={{
                    maxWidth: "100%",
                    maxHeight: "60vh",
                    objectFit: "contain",
                  }}
                />
              ) : mediaFile.mimeType.startsWith("video/") ? (
                <video
                  src={previewUrl}
                  controls
                  style={{ maxWidth: "100%", maxHeight: "60vh" }}
                />
              ) : (
                <Box>فرمت فایل قابل نمایش نیست: {mediaFile.mimeType}</Box>
              ))}
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
}
