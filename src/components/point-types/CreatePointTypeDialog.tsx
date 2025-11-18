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
  Box,
  CircularProgress,
  Typography,
} from '@mui/material';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { closeCreatePointTypeDialog } from '@/store/actions';
import { useCreatePointTypeMutation } from '@/store/api/pointTypes';
import { toast } from 'sonner';
import { pointTypeFormSchema, type PointTypeFormData } from '@/schemas/pointType';

export default function CreatePointTypeDialog() {
  const dispatch = useAppDispatch();
  const { createDialogOpen } = useAppSelector((state) => state.pointTypes);
  
  const [createPointType, { isLoading: isCreating }] = useCreatePointTypeMutation();
  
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

  const handleClose = () => {
    dispatch(closeCreatePointTypeDialog());
    reset();
  };

  const onSubmit = async (data: PointTypeFormData) => {
    try {
      await createPointType({
        title: data.title,
      }).unwrap();
      
      toast.success('نوع امتیاز با موفقیت ایجاد شد');
      handleClose();
    } catch (error) {
      console.error('Error creating point type:', error);
      toast.error('خطا در ایجاد نوع امتیاز');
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
          <Typography component="span" variant="h6" fontWeight="bold">
            افزودن نوع امتیاز جدید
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
            disabled={isCreating}
            sx={{
              bgcolor: '#800020',
              '&:hover': {
                bgcolor: '#600010',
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

