import { Typography, Chip, IconButton, Box } from "@mui/material";
import { Edit, Trash2, RefreshCw, CreditCard, Eye } from "lucide-react";
import { Campaign, CampaignStatus } from "@/interfaces/campaign";
import { formatPersianDate } from "@/utils/persian-date";
import { STATUS_COLORS, getStatusLabel } from "@/constants/campaignStatus";

export interface CampaignsTableColumn {
  key: string;
  label: string;
  render: (
    campaign: Campaign,
    onEdit?: (campaign: Campaign) => void,
    onDelete?: (campaign: Campaign) => void,
    onStatusChangeClick?: (campaign: Campaign) => void,
    onPaymentClick?: (campaign: Campaign) => void,
    onViewClick?: (campaign: Campaign) => void,
    getStatusLabel?: (status: CampaignStatus) => string,
    isContentProvider?: boolean
  ) => React.ReactNode;
}

const getStatusBadge = (
  status: CampaignStatus,
  getStatusLabel: (status: CampaignStatus) => string
) => {
  return (
    <Chip
      label={getStatusLabel(status)}
      color={STATUS_COLORS[status]}
      size="small"
      sx={{
        fontWeight: "medium",
      }}
    />
  );
};

export const campaignsTableColumns: CampaignsTableColumn[] = [
  {
    key: "title",
    label: "عنوان",
    render: (campaign: Campaign) => (
      <Box>
        <Typography variant="body2" fontWeight="medium">
          {campaign.title || "-"}
        </Typography>
        {campaign.description && (
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", mt: 0.5 }}
          >
            {campaign.description.length > 50
              ? `${campaign.description.substring(0, 50)}...`
              : campaign.description}
          </Typography>
        )}
      </Box>
    ),
  },
  {
    key: "status",
    label: "وضعیت",
    render: (
      campaign: Campaign,
      _onEdit,
      _onDelete,
      _onStatusChangeClick,
      _onPaymentClick,
      _onViewClick,
      getStatusLabel
    ) => {
      return (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {getStatusBadge(
            campaign.status,
            getStatusLabel || ((s: CampaignStatus) => s)
          )}
        </Box>
      );
    },
  },
  {
    key: "dates",
    label: "تاریخ شروع/پایان",
    render: (campaign: Campaign) => (
      <Box>
        <Typography variant="caption" display="block">
          شروع: {formatPersianDate(campaign.startAtDate)}
        </Typography>
        <Typography variant="caption" display="block">
          پایان: {formatPersianDate(campaign.endAtDate)}
        </Typography>
      </Box>
    ),
  },
  {
    key: "group",
    label: "گروه",
    render: (campaign: Campaign) => (
      <Typography variant="body2">{campaign.group?.title || "-"}</Typography>
    ),
  },
  {
    key: "createdAt",
    label: "تاریخ ایجاد",
    render: (campaign: Campaign) => (
      <Typography variant="body2">
        {formatPersianDate(campaign.createdAt)}
      </Typography>
    ),
  },
  {
    key: "actions",
    label: "عملیات",
    render: (
      campaign: Campaign,
      onEdit,
      onDelete,
      onStatusChangeClick,
      onPaymentClick,
      onViewClick,
      _getStatusLabel,
      isContentProvider
    ) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <IconButton
          size="small"
          onClick={() => onEdit?.(campaign)}
          sx={{
            color: "#dc2626",
            "&:hover": {
              bgcolor: "rgba(220, 38, 38, 0.1)",
            },
          }}
          title="ویرایش"
          disabled={campaign.status !== "PENDING"}
        >
          <Edit size={18} />
        </IconButton>

        <IconButton
          size="small"
          onClick={() => onDelete?.(campaign)}
          sx={{
            color: "#dc2626",
            "&:hover": {
              bgcolor: "rgba(220, 38, 38, 0.1)",
            },
          }}
          title="حذف"
          disabled={campaign.status !== "CANCELLED"}
        >
          <Trash2 size={18} />
        </IconButton>
        {!isContentProvider && (
          <IconButton
            size="small"
            onClick={() => onStatusChangeClick?.(campaign)}
            sx={{
              color: "#800020",
              "&:hover": {
                bgcolor: "rgba(128, 0, 32, 0.1)",
              },
            }}
            title="تغییر وضعیت"
          >
            <RefreshCw size={18} />
          </IconButton>
        )}
          <IconButton
            size="small"
            onClick={() => onPaymentClick?.(campaign)}
            sx={{
              color: "#16a34a",
              "&:hover": {
                bgcolor: "rgba(22, 163, 74, 0.1)",
              },
            }}
            title="پرداخت"
            disabled={!(campaign.status === "PENDING" || campaign.status === "PAUSED")}
          >
            <CreditCard size={18} />
          </IconButton>

        <IconButton
          size="small"
          onClick={() => onViewClick?.(campaign)}
          sx={{
            color: "#0288d1",
            "&:hover": {
              bgcolor: "rgba(2, 136, 209, 0.1)",
            },
          }}
          title="مشاهده جزئیات"
        >
          <Eye size={18} />
        </IconButton>
      </Box>
    ),
  },
];
