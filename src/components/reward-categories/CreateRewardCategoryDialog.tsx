'use client';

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
import { closeCreateRewardCategoryDialog } from '@/store/actions';
import { useCreateRewardCategoryMutation } from '@/store/api/rewardCategories';
import { toast } from 'sonner';
import { Controller } from 'react-hook-form';

const rewardCategorySchema = z.object({
  name: z.string().min(1, 'نام الزامی است').max(100, 'نام نمی‌تواند بیشتر از 100 کاراکتر باشد'),
  description: z.string().max(500, 'توضیحات نمی‌تواند بیشتر از 500 کاراکتر باشد').optional(),
});

type RewardCategoryFormData = z.infer<typeof rewardCategorySchema>;

export default function CreateRewardCategoryDialog() {
  const dispatch = useAppDispatch();
  const { createDialogOpen } = useAppSelector((state) => state.rewardCategories || { createDialogOpen: false });
  
  const [createRewardCategory, { isLoading: isCreating }] = useCreateRewardCategoryMutation();
  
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

  const handleClose = () => {
    dispatch(closeCreateRewardCategoryDialog());
    reset();
  };

  const onSubmit: SubmitHandler<RewardCategoryFormData> = async (data) => {
    try {
      await createRewardCategory(data).unwrap();
      toast.success('دسته‌بندی با موفقیت ایجاد شد');
      handleClose();
    } catch (error) {
      console.error('Error creating reward category:', error);
      toast.error('خطا در ایجاد دسته‌بندی');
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
            افزودن دسته‌بندی جدید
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
