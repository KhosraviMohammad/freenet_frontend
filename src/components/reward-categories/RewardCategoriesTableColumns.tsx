import { RewardCategory } from "@/interfaces/reward";
import { IconButton, Tooltip, Chip } from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";

interface Column {
  key: string;
  label: string;
  render: (
    category: RewardCategory,
    onEdit: (category: RewardCategory) => void,
    onDelete: (category: RewardCategory) => void
  ) => React.ReactNode;
}

export const rewardCategoriesTableColumns: Column[] = [
  {
    key: "name",
    label: "نام",
    render: (category) => category.name,
  },
  {
    key: "description",
    label: "توضیحات",
    render: (category) => category.description || "-",
  },
  {
    key: "createdAt",
    label: "تاریخ ایجاد",
    render: (category) =>
      new Date(category.createdAt).toLocaleDateString('fa-IR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
  },
  {
    key: "actions",
    label: "عملیات",
    render: (category, onEdit, onDelete) => (
      <>
        <Tooltip title="ویرایش">
          <IconButton
            size="small"
            onClick={() => onEdit(category)}
            sx={{
              color: "#800020",
              "&:hover": {
                bgcolor: "rgba(128, 0, 32, 0.1)",
              },
            }}
          >
            <Edit fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="حذف">
          <IconButton
            size="small"
            onClick={() => onDelete(category)}
            sx={{
              color: "error.main",
              "&:hover": {
                bgcolor: "rgba(211, 47, 47, 0.1)",
              },
            }}
          >
            <Delete fontSize="small" />
          </IconButton>
        </Tooltip>
      </>
    ),
  },
];

