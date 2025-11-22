"use client";

import { useState, useEffect } from "react";
import { Mission, MissionStatus, GetMissionsRequest } from "@/interfaces/mission";
import { 
  useGetMissionsQuery, 
  useDeleteMissionMutation,
  useUpdateMissionStatusMutation,
  useGetMissionConfigsQuery,
} from "@/store/api/missions";
import { useAppDispatch } from "@/store/hooks";
import {
  openEditMissionDialog,
  openConfirmationDialog,
  openCreateMissionDialog,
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
import { missionsTableColumns } from "./MissionsTableColumns";
import EditMissionDialog from "./EditMissionDialog";
import CreateMissionDialog from "./CreateMissionDialog";
import ConfirmationDialog from "@/components/global/ConfirmationDialog";
import { Search } from "@mui/icons-material";
import { SYSTEM_ERRORS } from "@/utils/errors/registry";
import { getReadableError } from "@/utils/errors/appErrors";
import { getValidStatusTransitions, getStatusTransitionRequirements, getStatusTransitionReason } from "@/utils/mission-status-state-machine";

const STATUS_OPTIONS: { value: MissionStatus; label: string }[] = [
  { value: 'PENDING', label: 'در انتظار' },
  { value: 'CHECKED', label: 'بررسی شده' },
  { value: 'CHECKPAUSED', label: 'بررسی متوقف' },
  { value: 'ACTIVE', label: 'فعال' },
  { value: 'UPDATABLE', label: 'قابل بروزرسانی' },
  { value: 'PAUSED', label: 'متوقف شده' },
  { value: 'COMPLETED', label: 'تکمیل شده' },
  { value: 'CANCELLED', label: 'لغو شده' },
];

export default function MissionsTable() {
  const dispatch = useAppDispatch();
  const [filters, setFilters] = useState<GetMissionsRequest>({
    page: 1,
    limit: 15,
  });
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const {
    data: response,
    isLoading: loading,
    error,
  } = useGetMissionsQuery(filters);
  
  const { data: missionConfigs } = useGetMissionConfigsQuery();
  const [deleteMission] = useDeleteMissionMutation();
  const [updateMissionStatus] = useUpdateMissionStatusMutation();

  const missions = response?.data || [];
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
    if (status === 'all') {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { status: _, ...rest } = filters;
      setFilters({ ...rest, page: 1 });
    } else {
      setFilters({ ...filters, status: status as MissionStatus, page: 1 });
    }
  };

  const handleMissionTypeFilter = (missionTypeId: string) => {
    if (missionTypeId === 'all') {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { missionTypeId: _, ...rest } = filters;
      setFilters({ ...rest, page: 1 });
    } else {
      setFilters({ ...filters, missionTypeId, page: 1 });
    }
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

  const handleStatusChange = async (mission: Mission, newStatus: MissionStatus) => {
    // Validate transition using state machine
    const validTransitions = getValidStatusTransitions(mission.status);
    if (!validTransitions.includes(newStatus)) {
      toast.error(`تغییر وضعیت از "${getStatusLabel(mission.status)}" به "${getStatusLabel(newStatus)}" مجاز نیست`);
      return;
    }

    // Check requirements
    const requirements = getStatusTransitionRequirements(mission.status, newStatus);
    
    if (requirements.requiresPointId && !mission.pointId) {
      toast.error('برای تغییر وضعیت به "بررسی شده"، ماموریت باید دارای شناسه امتیاز باشد');
      return;
    }

    try {
      await updateMissionStatus({
        id: mission.id,
        data: { status: newStatus },
      }).unwrap();
      const reason = getStatusTransitionReason(mission.status, newStatus);
      toast.success(reason || 'وضعیت ماموریت با موفقیت تغییر کرد');
    } catch (error) {
      console.error('Error updating mission status:', error);
      const errorMessage = getReadableError(error);
      toast.error(errorMessage || 'خطا در تغییر وضعیت ماموریت');
    }
  };

  const getStatusLabel = (status: MissionStatus) => {
    return STATUS_OPTIONS.find(s => s.value === status)?.label || status;
  };

  const getMissionTypeName = (typeId: string | null) => {
    if (!typeId) return '-';
    return missionConfigs?.missionTypes.find(t => t.id === typeId)?.name || typeId;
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

        {/* Filters */}
        <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>وضعیت</InputLabel>
            <Select
              value={filters.status || 'all'}
              onChange={(e) => handleStatusFilter(e.target.value)}
              label="وضعیت"
            >
              <MenuItem value="all">همه وضعیت‌ها</MenuItem>
              {STATUS_OPTIONS.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {missionConfigs && (
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>نوع ماموریت</InputLabel>
              <Select
                value={filters.missionTypeId || 'all'}
                onChange={(e) => handleMissionTypeFilter(e.target.value)}
                label="نوع ماموریت"
              >
                <MenuItem value="all">همه انواع</MenuItem>
                {missionConfigs.missionTypes.map((type) => (
                  <MenuItem key={type.id} value={type.id}>
                    {type.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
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
                          handleStatusChange,
                          getStatusLabel,
                          getMissionTypeName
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
      <ConfirmationDialog />
    </Card>
  );
}

