'use client';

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
import { closeCreatePointDialog } from '@/store/actions';
import { useCreatePointMutation } from '@/store/api/points';
import { toast } from 'sonner';
import { createPointFormSchema, type CreatePointFormData } from '@/schemas/createPoint';

export default function CreatePointDialog() {
  const dispatch = useAppDispatch();
  const { createDialogOpen } = useAppSelector((state) => state.points);
  
  const [createPoint, { isLoading: isCreating }] = useCreatePointMutation();
  
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreatePointFormData>({
    resolver: zodResolver(createPointFormSchema),
    defaultValues: {
      title: '',
      value: 0,
      pointTypeId: '',
      isActive: true,
    },
  });

  const handleClose = () => {
    dispatch(closeCreatePointDialog());
    reset();
  };

  const onSubmit = async (data: CreatePointFormData) => {
    try {
      await createPoint({
        title: data.title,
        value: data.value,
        pointTypeId: data.pointTypeId,
        isActive: data.isActive ?? true,
      }).unwrap();
      
      toast.success('امتیاز با موفقیت ایجاد شد');
      handleClose();
    } catch (error) {
      console.error('Error creating point:', error);
      toast.error('خطا در ایجاد امتیاز');
    }
  };

  return (
    <Dialog
      open={createDialogOpen}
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
            افزودن امتیاز جدید
          </Typography>
        </DialogTitle>
        
        <DialogContent sx={{ pt: 3 }}>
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
                  size="small"
                  inputProps={{ min: 0 }}
                  error={!!errors.value}
                  helperText={errors.value?.message}
                  onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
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
                  required
                  size="small"
                  error={!!errors.pointTypeId}
                  helperText={errors.pointTypeId?.message}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 1,
                    },
                  }}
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
                      checked={field.value ?? true}
                      color="primary"
                    />
                  }
                  label="فعال"
                />
              )}
            />
          </Box>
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
            disabled={isCreating}
            sx={{
              bgcolor: '#dc2626',
              '&:hover': {
                bgcolor: '#b91c1c',
              },
            }}
          >
            {isCreating ? <CircularProgress size={20} color="inherit" /> : 'ایجاد'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

