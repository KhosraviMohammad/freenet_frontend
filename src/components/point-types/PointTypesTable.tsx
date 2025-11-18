"use client";

import { useState, useEffect } from "react";
import { GetPointTypesRequest, PointType } from "@/interfaces/point";
import { useGetPointTypesQuery, useDeletePointTypeMutation } from "@/store/api/pointTypes";
import { useAppDispatch } from "@/store/hooks";
import {
  openEditPointTypeDialog,
  openConfirmationDialog,
  openCreatePointTypeDialog,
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
import { pointTypesTableColumns } from "./PointTypesTableColumns";
import EditPointTypeDialog from "./EditPointTypeDialog";
import CreatePointTypeDialog from "./CreatePointTypeDialog";
import ConfirmationDialog from "@/components/global/ConfirmationDialog";
import { Search } from "@mui/icons-material";

export default function PointTypesTable() {
  const dispatch = useAppDispatch();
  const [filters, setFilters] = useState<GetPointTypesRequest>({
    page: 1,
    limit: 15,
  });
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const {
    data: response,
    isLoading: loading,
    error,
  } = useGetPointTypesQuery(filters);
  const [deletePointType] = useDeletePointTypeMutation();

  const pointTypes = response?.data || [];
  const totalPages = response?.totalPages || 0;
  const total = response?.total || 0;

  useEffect(() => {
    if (error) {
      console.log("Error loading point types:", error);
      toast.error("خطا در بارگذاری انواع امتیاز");
    }
  }, [error]);

  // Update filters when debounced search term changes
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      search: debouncedSearchTerm || undefined,
      page: 1,
    }));
  }, [debouncedSearchTerm]);

  const handlePageChange = (newPage: number) => {
    setFilters({ ...filters, page: newPage });
  };

  const handleEdit = (pointType: PointType) => {
    dispatch(openEditPointTypeDialog(pointType.id));
  };

  const handleDelete = (pointType: PointType) => {
    dispatch(
      openConfirmationDialog(
        "حذف نوع امتیاز",
        `آیا از حذف نوع امتیاز "${pointType.title}" اطمینان دارید؟`,
        async () => {
          try {
            await deletePointType(pointType.id).unwrap();
            toast.success("نوع امتیاز با موفقیت حذف شد");
          } catch (error) {
            console.log("Error deleting point type:", error);
            toast.error("خطا در حذف نوع امتیاز");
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
            flexDirection: { xs: "column", sm: "row" },
          }}
        >
          <TextField
            placeholder="جستجو بر اساس عنوان..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            size="small"
            variant="outlined"
            InputProps={{
              endAdornment: <Search sx={{ color: "text.secondary", ml: 1 }} />,
            }}
            sx={{
              width: "250px",
              "& .MuiInputBase-root": {
                height: { xs: "40px", sm: "auto" },
              },
            }}
          />
          <Button
            variant="contained"
            onClick={() => dispatch(openCreatePointTypeDialog())}
            size="small"
            sx={{
              bgcolor: "#800020",
              "&:hover": {
                bgcolor: "#600010",
              },
              width: { xs: "100%", sm: "auto" },
              minHeight: { xs: "40px", sm: "auto" },
            }}
          >
            افزودن نوع امتیاز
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
                {pointTypesTableColumns.map((column) => (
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
                    colSpan={pointTypesTableColumns.length}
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
              ) : pointTypes.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={pointTypesTableColumns.length}
                    align="center"
                    sx={{ py: 8 }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      نوع امتیازی یافت نشد
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                pointTypes.map((pointType) => (
                  <TableRow
                    key={pointType.id}
                    sx={{
                      "&:hover": { bgcolor: "action.hover" },
                      transition: "background-color 0.2s",
                    }}
                  >
                    {pointTypesTableColumns.map((column) => (
                      <TableCell
                        key={column.key}
                        align="center"
                        sx={{
                          fontSize: "0.875rem",
                          color: "text.primary",
                        }}
                      >
                        {column.render(pointType, handleEdit, handleDelete)}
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

      <EditPointTypeDialog />
      <CreatePointTypeDialog />
      <ConfirmationDialog />
    </Card>
  );
}

