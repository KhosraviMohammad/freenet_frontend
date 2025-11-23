"use client";

import { useState, useEffect } from "react";
import { CampaignGroup } from "@/interfaces/campaign";
import { 
  useGetCampaignGroupsQuery, 
  useDeleteCampaignGroupMutation,
} from "@/store/api/campaigns";
import { useAppDispatch } from "@/store/hooks";
import {
  openEditCampaignGroupDialog,
  openConfirmationDialog,
  openCreateCampaignGroupDialog,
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
  TextField,
} from "@mui/material";
import { toast } from "sonner";
import { campaignGroupsTableColumns } from "./CampaignGroupsTableColumns";
import EditCampaignGroupDialog from "./EditCampaignGroupDialog";
import CreateCampaignGroupDialog from "./CreateCampaignGroupDialog";
import ConfirmationDialog from "@/components/global/ConfirmationDialog";
import { Search } from "@mui/icons-material";
import { SYSTEM_ERRORS } from "@/utils/errors/registry";
import { getReadableError } from "@/utils/errors/appErrors";

export default function CampaignGroupsTable() {
  const dispatch = useAppDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const {
    data: campaignGroups,
    isLoading: loading,
    error,
  } = useGetCampaignGroupsQuery();
  
  const [deleteCampaignGroup] = useDeleteCampaignGroupMutation();

  // Filter campaign groups based on search term
  const filteredCampaignGroups = campaignGroups?.filter((group) => {
    if (!debouncedSearchTerm) return true;
    const search = debouncedSearchTerm.toLowerCase();
    return (
      group.title?.toLowerCase().includes(search) ||
      group.description?.toLowerCase().includes(search)
    );
  }) || [];

  useEffect(() => {
    if (error) {
      const errorMessage = getReadableError(error);
      toast.error(errorMessage || SYSTEM_ERRORS.UNKNOWN.message);
    }
  }, [error]);

  const handleEdit = (campaignGroup: CampaignGroup) => {
    dispatch(openEditCampaignGroupDialog(campaignGroup.id));
  };

  const handleDelete = (campaignGroup: CampaignGroup) => {
    dispatch(
      openConfirmationDialog(
        "حذف گروه کمپین",
        `آیا از حذف گروه کمپین "${campaignGroup.title || 'بدون عنوان'}" اطمینان دارید؟`,
        async () => {
          try {
            await deleteCampaignGroup(campaignGroup.id).unwrap();
            toast.success("گروه کمپین با موفقیت حذف شد");
          } catch (error) {
            console.log("Error deleting campaign group:", error);
            toast.error("خطا در حذف گروه کمپین");
          }
        }
      )
    );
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
            onClick={() => dispatch(openCreateCampaignGroupDialog())}
            size="small"
            sx={{
              bgcolor: "#800020",
              "&:hover": {
                bgcolor: "#600010",
              },
            }}
          >
            افزودن گروه کمپین
          </Button>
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
                {campaignGroupsTableColumns.map((column) => (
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
                    colSpan={campaignGroupsTableColumns.length}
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
              ) : filteredCampaignGroups.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={campaignGroupsTableColumns.length}
                    align="center"
                    sx={{ py: 8 }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      {searchTerm ? "گروه کمپینی یافت نشد" : "گروه کمپینی وجود ندارد"}
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                filteredCampaignGroups.map((campaignGroup) => (
                  <TableRow
                    key={campaignGroup.id}
                    sx={{
                      "&:hover": { bgcolor: "action.hover" },
                      transition: "background-color 0.2s",
                    }}
                  >
                    {campaignGroupsTableColumns.map((column) => (
                      <TableCell
                        key={column.key}
                        align="center"
                        sx={{
                          fontSize: "0.875rem",
                          color: "text.primary",
                        }}
                      >
                        {column.render(
                          campaignGroup,
                          handleEdit,
                          handleDelete
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>

      <EditCampaignGroupDialog />
      <CreateCampaignGroupDialog />
      <ConfirmationDialog />
    </Card>
  );
}

