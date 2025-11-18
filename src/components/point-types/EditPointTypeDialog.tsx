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
  Box,
  CircularProgress,
  Typography,
} from '@mui/material';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { closeEditPointTypeDialog } from '@/store/actions';
import { useGetPointTypeQuery, useUpdatePointTypeMutation } from '@/store/api/pointTypes';
import { toast } from 'sonner';
import { pointTypeFormSchema, type PointTypeFormData } from '@/schemas/pointType';

export default function EditPointTypeDialog() {
  const dispatch = useAppDispatch();
  const { editDialogOpen, selectedPointType } = useAppSelector((state) => state.pointTypes);
  
  const { data: pointType, isLoading } = useGetPointTypeQuery(selectedPointType || '', {
    skip: !selectedPointType,
  });
  
  const [updatePointType, { isLoading: isUpdating }] = useUpdatePointTypeMutation();
  
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PointTypeFormData>({
    resolver: zodResolver(pointTypeFormSchema),
    defaultValues: {
      title: '',
    },
  });

  useEffect(() => {
    if (pointType) {
      reset({
        title: pointType.title || '',
      });
    }
  }, [pointType, reset]);

  const handleClose = () => {
    dispatch(closeEditPointTypeDialog());
    reset();
  };

  const onSubmit = async (data: PointTypeFormData) => {
    if (!selectedPointType) return;

    try {
      await updatePointType({
        id: selectedPointType,
        data: {
          title: data.title,
        },
      }).unwrap();
      
      toast.success('نوع امتیاز با موفقیت بروزرسانی شد');
      handleClose();
    } catch (error) {
      console.error('Error updating point type:', error);
      toast.error('خطا در بروزرسانی نوع امتیاز');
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
          <Typography component="span" variant="h6" fontWeight="bold">
            ویرایش نوع امتیاز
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
            </Box>
          )}
        </DialogContent>
        
        <DialogActions sx={{ px: 3, py: 2, borderTop: 1, borderColor: 'divider' }}>
          <Button
            onClick={handleClose}
            variant="outlined"
            sx={{
              color: '#800020',
              borderColor: '#800020',
              '&:hover': {
                borderColor: '#600010',
                bgcolor: 'rgba(128, 0, 32, 0.05)',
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
              bgcolor: '#800020',
              '&:hover': {
                bgcolor: '#600010',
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

