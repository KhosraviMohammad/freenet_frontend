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
  Box,
  CircularProgress,
  Typography,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { closeEditPointDialog } from "@/store/actions";
import { useGetPointQuery, useUpdatePointMutation } from "@/store/api/points/points";
import { useGetPointTypesQuery } from "@/store/api/pointTypes";
import { toast } from "sonner";
import { pointFormSchema, type PointFormData } from "@/schemas/point";
import { SYSTEM_ERRORS } from "@/utils/errors/registry";
import { convertBusinessError, getReadableError } from "@/utils/errors/appErrors";
import { POINT_ERRORS } from "@/store/api/points/errors";
import SearchableAutocomplete from "@/components/global/SearchableAutocomplete";
import { PointType } from "@/interfaces/point";

export default function EditPointDialog() {
  const dispatch = useAppDispatch();
  const { editDialogOpen, selectedPoint } = useAppSelector(
    (state) => state.points
  );

  const pointStateQuery = useGetPointQuery(selectedPoint || "", {
    skip: !selectedPoint,
  });

  const [updatePoint, pointStateUpdateMutation] = useUpdatePointMutation();
  const isUpdating = pointStateUpdateMutation.isLoading;

  useEffect(() => {
    if (pointStateQuery.error) {
      const errorData = convertBusinessError(pointStateQuery.error, POINT_ERRORS);
      const errorMessage = getReadableError(errorData || pointStateQuery.error);
      toast.error(errorMessage || SYSTEM_ERRORS.UNKNOWN.message);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pointStateQuery.isError, pointStateQuery.error]);

  useEffect(() => {
    if (pointStateUpdateMutation.error) {
      const errorData = convertBusinessError(pointStateUpdateMutation.error, POINT_ERRORS);
      const errorMessage = getReadableError(errorData || pointStateUpdateMutation.error);
      toast.error(errorMessage || SYSTEM_ERRORS.UNKNOWN.message);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pointStateUpdateMutation.isError, pointStateUpdateMutation.error]);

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
    if (pointStateQuery.data) {
      reset({
        title: pointStateQuery.data.title || "",
        value: pointStateQuery.data.value || 0,
        pointTypeId: pointStateQuery.data.pointTypeId || "",
        isActive: pointStateQuery.data.isActive ?? true,
      });
    }
  }, [pointStateQuery.data, reset]);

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
          pointTypeId: data.pointTypeId,
          isActive: data.isActive,
        },
      }).unwrap();

      toast.success("امتیاز با موفقیت بروزرسانی شد");
      handleClose();
    } catch (error) {
      const errorData = convertBusinessError(error, POINT_ERRORS);
      const errorMessage = getReadableError(errorData || error);
      toast.error(errorMessage || SYSTEM_ERRORS.UNKNOWN.message);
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
          {pointStateQuery.isLoading ? (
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
                  <SearchableAutocomplete<PointType>
                    useQuery={useGetPointTypesQuery}
                    getOptionLabel={(option) => option.title || ''}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    valueId={field.value ? field.value : null}
                    initialValue={pointStateQuery.data?.pointType || null}
                    initialValueMarkerLabel="مقدار ثبت‌شده"
                    onChange={(newValue) => {
                      field.onChange(newValue ? newValue.id : '');
                    }}
                    label="نوع امتیاز"
                    error={!!errors.pointTypeId}
                    helperText={errors.pointTypeId?.message}
                    searchPlaceholder="جستجوی نوع امتیاز..."
                    noOptionsText="نوع امتیازی یافت نشد"
                    loadingText="در حال بارگذاری..."
                    limit={100}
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
            disabled={isUpdating}
            sx={{
              bgcolor: "#800020",
              "&:hover": {
                bgcolor: "#600010",
              },
            }}
          >
            {pointStateQuery.isLoading || isUpdating ? (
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
