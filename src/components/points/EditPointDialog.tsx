"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControlLabel,
  Switch,
  Autocomplete,
  Box,
  CircularProgress,
  Typography,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { closeEditPointDialog } from "@/store/actions";
import { useGetPointQuery, useUpdatePointMutation } from "@/store/api/points";
import { useGetPointTypesQuery } from "@/store/api/pointTypes";
import { toast } from "sonner";
import { pointFormSchema, type PointFormData } from "@/schemas/point";

export default function EditPointDialog() {
  const dispatch = useAppDispatch();
  const { editDialogOpen, selectedPoint } = useAppSelector(
    (state) => state.points
  );

  const { data: point, isLoading } = useGetPointQuery(selectedPoint || "", {
    skip: !selectedPoint,
  });

  const [updatePoint, { isLoading: isUpdating }] = useUpdatePointMutation();
  const { data: pointTypesResponse } = useGetPointTypesQuery({ limit: 1000 });
  const pointTypes = pointTypesResponse?.data || [];

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PointFormData>({
    resolver: zodResolver(pointFormSchema),
    defaultValues: {
      title: "",
      value: 0,
      pointTypeId: "",
      isActive: true,
    },
  });

  useEffect(() => {
    if (point) {
      reset({
        title: point.title || "",
        value: point.value || 0,
        pointTypeId: point.pointTypeId || "",
        isActive: point.isActive ?? true,
      });
    }
  }, [point, reset]);

  const handleClose = () => {
    dispatch(closeEditPointDialog());
    reset();
  };

  const onSubmit = async (data: PointFormData) => {
    if (!selectedPoint) return;

    try {
      await updatePoint({
        id: selectedPoint,
        data: {
          title: data.title,
          value: data.value,
          pointTypeId: data.pointTypeId || undefined,
          isActive: data.isActive,
        },
      }).unwrap();

      toast.success("امتیاز با موفقیت بروزرسانی شد");
      handleClose();
    } catch (error) {
      console.error("Error updating point:", error);
      toast.error("خطا در بروزرسانی امتیاز");
    }
  };

  return (
    <Dialog
      open={editDialogOpen}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <DialogTitle 
          sx={{ 
            pb: 2, 
            borderBottom: 1, 
            borderColor: "divider",
            position: 'sticky',
            top: 0,
            bgcolor: 'background.paper',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography component="span" variant="h6" fontWeight="bold">
            ویرایش امتیاز
          </Typography>
          <IconButton
            onClick={handleClose}
            size="small"
            sx={{
              color: 'text.secondary',
              '&:hover': {
                bgcolor: 'action.hover',
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent 
          sx={{ 
            pt: 3, 
            overflowY: 'auto',
            flex: 1,
            minHeight: 0,
          }}
        >
          {isLoading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress size={32} />
            </Box>
          ) : (
            <Box
              sx={{ display: "flex", flexDirection: "column", gap: 3 }}
            >
              <Controller
                name="title"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="عنوان"
                    variant="outlined"
                    fullWidth
                    size="small"
                    error={!!errors.title}
                    helperText={errors.title?.message}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 1,
                      },
                    }}
                  />
                )}
              />

              <Controller
                name="value"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="مقدار"
                    variant="outlined"
                    type="number"
                    fullWidth
                    size="small"
                    inputProps={{ min: 0 }}
                    error={!!errors.value}
                    helperText={errors.value?.message}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 1,
                      },
                    }}
                  />
                )}
              />

              <Controller
                name="pointTypeId"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    options={pointTypes}
                    getOptionLabel={(option) => option.title || ''}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={pointTypes.find(pt => pt.id === field.value) || null}
                    onChange={(_, newValue) => {
                      field.onChange(newValue?.id || '');
                    }}
                    fullWidth
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="نوع امتیاز"
                        variant="outlined"
                        size="small"
                        error={!!errors.pointTypeId}
                        helperText={errors.pointTypeId?.message}
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: 1,
                          },
                        }}
                      />
                    )}
                    noOptionsText="نوع امتیازی یافت نشد"
                    loadingText="در حال بارگذاری..."
                  />
                )}
              />

              <Controller
                name="isActive"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={
                      <Switch
                        {...field}
                        checked={field.value}
                        color="primary"
                      />
                    }
                    label="فعال"
                  />
                )}
              />
            </Box>
          )}
        </DialogContent>

        <DialogActions
          sx={{ 
            px: 3, 
            py: 2, 
            borderTop: 1, 
            borderColor: "divider",
            position: 'sticky',
            bottom: 0,
            bgcolor: 'background.paper',
            zIndex: 1,
          }}
        >
          <Button
            onClick={handleClose}
            variant="outlined"
            sx={{
              color: "#800020",
              borderColor: "#800020",
              "&:hover": {
                borderColor: "#600010",
                bgcolor: "rgba(128, 0, 32, 0.05)",
              },
            }}
          >
            انصراف
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isLoading || isUpdating}
            sx={{
              bgcolor: "#800020",
              "&:hover": {
                bgcolor: "#600010",
              },
            }}
          >
            {isUpdating ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              "ذخیره"
            )}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
