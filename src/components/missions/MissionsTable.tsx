"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Mission, MissionStatus, GetMissionsRequest } from "@/interfaces/mission";
import { 
  useGetMissionsQuery, 
  useDeleteMissionMutation,
  useUpdateMissionStatusMutation,
} from "@/store/api/missions";
import { useAppDispatch } from "@/store/hooks";
import {
  openEditMissionDialog,
  openConfirmationDialog,
  openCreateMissionDialog,
  openStatusChangeMissionDialog,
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
} from "@mui/material";
import { toast } from "sonner";
import { missionsTableColumns } from "./MissionsTableColumns";
import EditMissionDialog from "./EditMissionDialog";
import CreateMissionDialog from "./CreateMissionDialog";
import ChangeMissionStatusDialog from "./ChangeMissionStatusDialog";
import ConfirmationDialog from "@/components/global/ConfirmationDialog";
import { Search } from "@mui/icons-material";
import { SYSTEM_ERRORS } from "@/utils/errors/registry";
import { getReadableError } from "@/utils/errors/appErrors";
import { getStatusLabel as getStatusLabelFromConstants } from "@/constants/missionStatus";
import { usePermissions } from "@/hooks/usePermissions";


export default function MissionsTable() {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<GetMissionsRequest>({
    page: 1,
    limit: 15,
  });
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const permission = usePermissions()
  const isContentProvider = permission?.role === "CONTENT_PROVIDER"

  // Get mission IDs from URL query params
  const missionIdsFromUrl = searchParams.get('ids');
  const missionIdsArray = missionIdsFromUrl ? missionIdsFromUrl.split(',').filter(Boolean) : [];

  const {
    data: response,
    isLoading: loading,
    error,
  } = useGetMissionsQuery(filters);
  
  const [deleteMission] = useDeleteMissionMutation();
  const [updateMissionStatus] = useUpdateMissionStatusMutation();

  const missions = response?.data || [];
  const totalPages = response?.totalPages || 0;
  const total = response?.total || 0;

  // Set mission IDs filter from URL on mount
  useEffect(() => {
    if (missionIdsArray.length > 0) {
      setFilters((prev) => ({
        ...prev,
        ids: missionIdsArray,
      }));
    }
  }, [missionIdsFromUrl]);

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


  const handleEdit = (mission: Mission) => {
    dispatch(openEditMissionDialog(mission.id));
  };

  const handleDelete = (mission: Mission) => {
    dispatch(
      openConfirmationDialog(
        "حذف ماموریت",
        `آیا از حذف ماموریت "${mission.title}" اطمینان دارید؟`,
        async () => {
          try {
            await deleteMission(mission.id).unwrap();
            toast.success("ماموریت با موفقیت حذف شد");
          } catch (error) {
            console.log("Error deleting mission:", error);
            toast.error("خطا در حذف ماموریت");
          }
        }
      )
    );
  };

  const handleStatusChangeClick = (mission: Mission) => {
    dispatch(openStatusChangeMissionDialog(mission.id));
  };

  const getStatusLabel = getStatusLabelFromConstants;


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
            onClick={() => dispatch(openCreateMissionDialog())}
            size="small"
            sx={{
              bgcolor: "#800020",
              "&:hover": {
                bgcolor: "#600010",
              },
            }}
          >
            افزودن ماموریت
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
                {missionsTableColumns.map((column) => (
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
                    colSpan={missionsTableColumns.length}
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
              ) : missions.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={missionsTableColumns.length}
                    align="center"
                    sx={{ py: 8 }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      ماموریتی یافت نشد
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                missions.map((mission) => (
                  <TableRow
                    key={mission.id}
                    sx={{
                      "&:hover": { bgcolor: "action.hover" },
                      transition: "background-color 0.2s",
                    }}
                  >
                    {missionsTableColumns.map((column) => (
                      <TableCell
                        key={column.key}
                        align="center"
                        sx={{
                          fontSize: "0.875rem",
                          color: "text.primary",
                        }}
                      >
                        {column.render(
                          mission,
                          handleEdit,
                          handleDelete,
                          handleStatusChangeClick,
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

      <EditMissionDialog />
      <CreateMissionDialog />
      <ChangeMissionStatusDialog />
      <ConfirmationDialog />
    </Card>
  );
}

