"use client";

import { useState, useEffect } from "react";
import {
  Campaign,
  CampaignStatus,
  GetCampaignsRequest,
} from "@/interfaces/campaign";
import {
  useGetCampaignsQuery,
  useDeleteCampaignMutation,
  useUpdateCampaignStatusMutation,
} from "@/store/api/campaigns";
import { useAppDispatch } from "@/store/hooks";
import {
  openEditCampaignDialog,
  openConfirmationDialog,
  openCreateCampaignDialog,
  openStatusChangeCampaignDialog,
  openPaymentCampaignDialog,
  openViewCampaignDialog,
} from "@/store/actions";
import { useDebounce } from "@/hooks/useDebounce";
import {
  Box,
  Card,
  CardContent,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  CircularProgress,
  Pagination,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";
import { toast } from "sonner";
import { campaignsTableColumns } from "./CampaignsTableColumns";
import EditCampaignDialog from "./EditCampaignDialog";
import CreateCampaignDialog from "./CreateCampaignDialog";
import ChangeCampaignStatusDialog from "./ChangeCampaignStatusDialog";
import CampaignPaymentDialog from "./CampaignPaymentDialog";
import ViewCampaignDialog from "./ViewCampaignDialog";
import ConfirmationDialog from "@/components/global/ConfirmationDialog";
import { Search } from "@mui/icons-material";
import { SYSTEM_ERRORS } from "@/utils/errors/registry";
import { getReadableError } from "@/utils/errors/appErrors";
import { getStatusLabel } from "@/constants/campaignStatus";
import { usePermissions } from "@/hooks/usePermissions";

export default function CampaignsTable() {
  const dispatch = useAppDispatch();
  const [filters, setFilters] = useState<GetCampaignsRequest>({
    page: 1,
    limit: 15,
  });
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const permission = usePermissions();
  const isContentProvider = permission?.role === "CONTENT_PROVIDER";

  const {
    data: response,
    isLoading: loading,
    error,
  } = useGetCampaignsQuery(filters);

  const [deleteCampaign] = useDeleteCampaignMutation();

  const campaigns = response?.data || [];
  const totalPages = response?.totalPages || 0;
  const total = response?.total || 0;

  useEffect(() => {
    if (error) {
      const errorMessage = getReadableError(error);
      toast.error(errorMessage || SYSTEM_ERRORS.UNKNOWN.message);
    }
  }, [error]);

  // Update filters when debounced search term changes
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      title: debouncedSearchTerm || undefined,
      page: 1,
    }));
  }, [debouncedSearchTerm]);

  const handlePageChange = (newPage: number) => {
    setFilters({ ...filters, page: newPage });
  };

  const handleStatusFilter = (status: string) => {
    if (status === "all") {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { status: _, ...rest } = filters;
      setFilters({ ...rest, page: 1 });
    } else {
      setFilters({ ...filters, status: status as CampaignStatus, page: 1 });
    }
  };

  const handleEdit = (campaign: Campaign) => {
    dispatch(openEditCampaignDialog(campaign.id));
  };

  const handleDelete = (campaign: Campaign) => {
    dispatch(
      openConfirmationDialog(
        "حذف کمپین",
        `آیا از حذف کمپین "${campaign.title || "بدون عنوان"}" اطمینان دارید؟`,
        async () => {
          try {
            await deleteCampaign(campaign.id).unwrap();
            toast.success("کمپین با موفقیت حذف شد");
          } catch (error) {
            console.log("Error deleting campaign:", error);
            toast.error("خطا در حذف کمپین");
          }
        }
      )
    );
  };

  const handleStatusChangeClick = (campaign: Campaign) => {
    dispatch(openStatusChangeCampaignDialog(campaign.id));
  };

  const handlePaymentClick = (campaign: Campaign) => {
    dispatch(openPaymentCampaignDialog(campaign.id));
  };

  const handleView = (campaign: Campaign) => {
    dispatch(openViewCampaignDialog(campaign.id));
  };

  return (
    <Card sx={{ borderRadius: 2, boxShadow: 2 }}>
      <CardContent sx={{ p: 3 }}>
        {/* Header with Add Button and Search */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
            gap: 1,
            flexWrap: "wrap",
          }}
        >
          <TextField
            placeholder="جستجو..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            size="small"
            variant="outlined"
            InputProps={{
              endAdornment: <Search sx={{ color: "text.secondary", ml: 1 }} />,
            }}
            sx={{
              width: "100%",
              maxWidth: "200px",
            }}
          />
          <Button
            variant="contained"
            onClick={() => dispatch(openCreateCampaignDialog())}
            size="small"
            sx={{
              bgcolor: "#800020",
              "&:hover": {
                bgcolor: "#600010",
              },
            }}
          >
            افزودن کمپین
          </Button>
        </Box>

        {/* Filters */}
        <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>وضعیت</InputLabel>
            <Select
              value={filters.status || "all"}
              onChange={(e) => handleStatusFilter(e.target.value)}
              label="وضعیت"
            >
              <MenuItem value="all">همه وضعیت‌ها</MenuItem>
              {[
                { value: "PENDING", label: "در انتظار" },
                { value: "CHECK", label: "بررسی" },
                { value: "CHECKPAUSED", label: "بررسی متوقف" },
                { value: "ACTIVE", label: "فعال" },
                { value: "PAUSED", label: "متوقف شده" },
                { value: "CANCELLED", label: "لغو شده" },
                { value: "COMPLETED", label: "تکمیل شده" },
              ].map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Table */}
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: "none",
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "grey.50" }}>
                {campaignsTableColumns.map((column) => (
                  <TableCell
                    key={column.key}
                    align="center"
                    sx={{
                      fontWeight: "bold",
                      fontSize: "0.75rem",
                      color: "text.primary",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell
                    colSpan={campaignsTableColumns.length}
                    align="center"
                    sx={{ py: 8 }}
                  >
                    <CircularProgress size={24} />
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 2 }}
                    >
                      در حال بارگذاری...
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : campaigns.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={campaignsTableColumns.length}
                    align="center"
                    sx={{ py: 8 }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      کمپینی یافت نشد
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                campaigns.map((campaign) => (
                  <TableRow
                    key={campaign.id}
                    sx={{
                      "&:hover": { bgcolor: "action.hover" },
                      transition: "background-color 0.2s",
                    }}
                  >
                    {campaignsTableColumns.map((column) => (
                      <TableCell
                        key={column.key}
                        align="center"
                        sx={{
                          fontSize: "0.875rem",
                          color: "text.primary",
                        }}
                      >
                        {column.render(
                          campaign,
                          handleEdit,
                          handleDelete,
                          handleStatusChangeClick,
                          handlePaymentClick,
                          handleView,
                          getStatusLabel,
                          isContentProvider
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        {totalPages > 0 && (
          <Box
            sx={{
              mt: 3,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              صفحه {filters.page} از {totalPages} (مجموع:{" "}
              {total.toLocaleString()} مورد)
            </Typography>
            <Pagination
              count={totalPages}
              page={filters.page}
              onChange={(_, page) => handlePageChange(page)}
              color="primary"
              shape="rounded"
              size="small"
              sx={{
                "& .MuiPaginationItem-root": {
                  minHeight: "32px",
                  height: "32px",
                  "&.Mui-selected": {
                    bgcolor: "#800020",
                    color: "white",
                    "&:hover": {
                      bgcolor: "#600010",
                    },
                  },
                },
              }}
            />
          </Box>
        )}
      </CardContent>

      <EditCampaignDialog />
      <CreateCampaignDialog />
      <ChangeCampaignStatusDialog />
      <CampaignPaymentDialog />
      <ViewCampaignDialog />
      <ConfirmationDialog />
    </Card>
  );
}
