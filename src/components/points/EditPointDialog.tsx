'use client';

import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControlLabel,
  Switch,
  MenuItem,
  Box,
  CircularProgress,
  Typography,
} from '@mui/material';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { closeEditPointDialog } from '@/store/actions';
import { useGetPointQuery, useUpdatePointMutation } from '@/store/api/points';
import { toast } from 'sonner';
import { pointFormSchema, type PointFormData } from '@/schemas/point';

export default function EditPointDialog() {
  const dispatch = useAppDispatch();
  const { editDialogOpen, selectedPoint } = useAppSelector((state) => state.points);
  
  const { data: point, isLoading } = useGetPointQuery(selectedPoint || '', {
    skip: !selectedPoint,
  });
  
  const [updatePoint, { isLoading: isUpdating }] = useUpdatePointMutation();
  
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PointFormData>({
    resolver: zodResolver(pointFormSchema),
    defaultValues: {
      title: '',
      value: 0,
      pointTypeId: '',
      isActive: true,
    },
  });

  useEffect(() => {
    if (point) {
      reset({
        title: point.title || '',
        value: point.value || 0,
        pointTypeId: point.pointTypeId || '',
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
      
      toast.success('امتیاز با موفقیت بروزرسانی شد');
      handleClose();
    } catch (error) {
      console.error('Error updating point:', error);
      toast.error('خطا در بروزرسانی امتیاز');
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
        },
      }}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle sx={{ pb: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="h6" fontWeight="bold">
            ویرایش امتیاز
          </Typography>
        </DialogTitle>
        
        <DialogContent sx={{ pt: 3 }}>
          {isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
              <CircularProgress size={32} />
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Controller
                name="title"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="عنوان"
                    variant="outlined"
                    fullWidth
                    required
                    size="small"
                    error={!!errors.title}
                    helperText={errors.title?.message}
                    sx={{
                      '& .MuiOutlinedInput-root': {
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
                    required
                    size="small"
                    inputProps={{ min: 0 }}
                    error={!!errors.value}
                    helperText={errors.value?.message}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                    sx={{
                      '& .MuiOutlinedInput-root': {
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
                  <TextField
                    {...field}
                    label="نوع امتیاز"
                    variant="outlined"
                    fullWidth
                    size="small"
                    select
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 1,
                      },
                    }}
                  >
                    <MenuItem value="">بدون نوع</MenuItem>
                    {point?.pointType && (
                      <MenuItem value={point.pointType.id}>
                        {point.pointType.title}
                      </MenuItem>
                    )}
                  </TextField>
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
        
        <DialogActions sx={{ px: 3, py: 2, borderTop: 1, borderColor: 'divider' }}>
          <Button
            onClick={handleClose}
            variant="outlined"
            sx={{
              color: '#dc2626',
              borderColor: '#dc2626',
              '&:hover': {
                borderColor: '#b91c1c',
                bgcolor: 'rgba(220, 38, 38, 0.05)',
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
              bgcolor: '#dc2626',
              '&:hover': {
                bgcolor: '#b91c1c',
              },
            }}
          >
            {isUpdating ? <CircularProgress size={20} color="inherit" /> : 'ذخیره'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

