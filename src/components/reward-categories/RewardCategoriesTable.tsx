"use client";

import { useState, useEffect } from "react";
import { GetRewardCategoriesRequest, RewardCategory } from "@/interfaces/reward";
import { useGetRewardCategoriesQuery, useDeleteRewardCategoryMutation } from "@/store/api/rewardCategories";
import { useAppDispatch } from "@/store/hooks";
import {
  openEditRewardCategoryDialog,
  openConfirmationDialog,
  openCreateRewardCategoryDialog,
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
import { rewardCategoriesTableColumns } from "./RewardCategoriesTableColumns";
import EditRewardCategoryDialog from "./EditRewardCategoryDialog";
import CreateRewardCategoryDialog from "./CreateRewardCategoryDialog";
import ConfirmationDialog from "@/components/global/ConfirmationDialog";
import { Search } from "@mui/icons-material";

export default function RewardCategoriesTable() {
  const dispatch = useAppDispatch();
  const [filters, setFilters] = useState<GetRewardCategoriesRequest>({
    page: 1,
    limit: 15,
  });
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const {
    data: response,
    isLoading: loading,
    error,
  } = useGetRewardCategoriesQuery(filters);
  const [deleteRewardCategory] = useDeleteRewardCategoryMutation();

  const categories = response?.data || [];
  const totalPages = response?.totalPages || 0;
  const total = response?.total || 0;

  useEffect(() => {
    if (error) {
      console.log("Error loading reward categories:", error);
      toast.error("خطا در بارگذاری دسته‌بندی‌ها");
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

  const handleEdit = (category: RewardCategory) => {
    dispatch(openEditRewardCategoryDialog(category.id));
  };

  const handleDelete = (category: RewardCategory) => {
    dispatch(
      openConfirmationDialog(
        "حذف دسته‌بندی",
        `آیا از حذف دسته‌بندی "${category.name}" اطمینان دارید؟`,
        async () => {
          try {
            await deleteRewardCategory(category.id).unwrap();
            toast.success("دسته‌بندی با موفقیت حذف شد");
          } catch (error) {
            console.log("Error deleting reward category:", error);
            toast.error("خطا در حذف دسته‌بندی");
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
          }}
        >
          <TextField
            placeholder="جستجو بر اساس نام..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            size="small"
            variant="outlined"
            InputProps={{
              endAdornment: <Search sx={{ color: "text.secondary", ml: 1 }} />,
            }}
            sx={{
              width: "100%",
              maxWidth: "250px",
            }}
          />
          <Button
            variant="contained"
            onClick={() => dispatch(openCreateRewardCategoryDialog())}
            size="small"
            sx={{
              bgcolor: "#800020",
              "&:hover": {
                bgcolor: "#600010",
              },
            }}
          >
            افزودن دسته‌بندی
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
                {rewardCategoriesTableColumns.map((column) => (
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
                    colSpan={rewardCategoriesTableColumns.length}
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
              ) : categories.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={rewardCategoriesTableColumns.length}
                    align="center"
                    sx={{ py: 8 }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      دسته‌بندی‌ای یافت نشد
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                categories.map((category) => (
                  <TableRow
                    key={category.id}
                    sx={{
                      "&:hover": { bgcolor: "action.hover" },
                      transition: "background-color 0.2s",
                    }}
                  >
                    {rewardCategoriesTableColumns.map((column) => (
                      <TableCell
                        key={column.key}
                        align="center"
                        sx={{
                          fontSize: "0.875rem",
                          color: "text.primary",
                        }}
                      >
                        {column.render(category, handleEdit, handleDelete)}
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

      <EditRewardCategoryDialog />
      <CreateRewardCategoryDialog />
      <ConfirmationDialog />
    </Card>
  );
}
