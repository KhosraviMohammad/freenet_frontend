'use client';

import { useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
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
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { closeEditRewardCategoryDialog } from '@/store/actions';
import { useGetRewardCategoryQuery, useUpdateRewardCategoryMutation } from '@/store/api/rewardCategories';
import { toast } from 'sonner';
import { Controller } from 'react-hook-form';

const rewardCategorySchema = z.object({
  name: z.string().min(1, 'نام الزامی است').max(100, 'نام نمی‌تواند بیشتر از 100 کاراکتر باشد'),
  description: z.string().max(500, 'توضیحات نمی‌تواند بیشتر از 500 کاراکتر باشد').optional(),
});

type RewardCategoryFormData = z.infer<typeof rewardCategorySchema>;

export default function EditRewardCategoryDialog() {
  const dispatch = useAppDispatch();
  const { editDialogOpen, selectedRewardCategory } = useAppSelector((state) => state.rewardCategories || { editDialogOpen: false, selectedRewardCategory: null });
  
  const { data: category, isLoading } = useGetRewardCategoryQuery(selectedRewardCategory || '', {
    skip: !selectedRewardCategory,
  });
  
  const [updateRewardCategory, { isLoading: isUpdating }] = useUpdateRewardCategoryMutation();
  
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RewardCategoryFormData>({
    resolver: zodResolver(rewardCategorySchema),
    defaultValues: {
      name: '',
      description: '',
    },
  });

  useEffect(() => {
    if (category) {
      reset({
        name: category.name || '',
        description: category.description || '',
      });
    }
  }, [category, reset]);

  const handleClose = () => {
    dispatch(closeEditRewardCategoryDialog());
    reset();
  };

  const onSubmit: SubmitHandler<RewardCategoryFormData> = async (data) => {
    if (!selectedRewardCategory) return;

    try {
      await updateRewardCategory({
        id: selectedRewardCategory,
        data,
      }).unwrap();
      
      toast.success('دسته‌بندی با موفقیت بروزرسانی شد');
      handleClose();
    } catch (error) {
      console.error('Error updating reward category:', error);
      toast.error('خطا در بروزرسانی دسته‌بندی');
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
        <DialogTitle 
          sx={{ 
            pb: 2, 
            borderBottom: 1, 
            borderColor: 'divider',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography component="span" variant="h6" fontWeight="bold">
            ویرایش دسته‌بندی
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
        
        <DialogContent sx={{ pt: 3 }}>
          {isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
              <CircularProgress size={32} />
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="نام دسته‌بندی"
                    variant="outlined"
                    fullWidth
                    size="small"
                    error={!!errors.name}
                    helperText={errors.name?.message}
                  />
                )}
              />
              
              <Controller
                name="description"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="توضیحات"
                    variant="outlined"
                    fullWidth
                    multiline
                    rows={3}
                    size="small"
                    error={!!errors.description}
                    helperText={errors.description?.message}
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
            borderColor: 'divider',
          }}
        >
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
