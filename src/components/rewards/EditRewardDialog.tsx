'use client';

import { useEffect } from 'react';
import { useForm, type SubmitHandler, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  CircularProgress,
  Typography,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { closeEditRewardDialog } from '@/store/actions';
import { useGetRewardQuery, useUpdateRewardMutation } from '@/store/api/rewards';
import { toast } from 'sonner';
import { rewardFormSchema, type RewardFormData, RewardConfigHttpMethod, RewardStatus } from '@/schemas/reward';
import BasicRewardInfo from './BasicRewardInfo';
import RewardConfigSection from './RewardConfigSection';

export default function EditRewardDialog() {
  const dispatch = useAppDispatch();
  const { editDialogOpen, selectedReward } = useAppSelector((state) => state.rewards || { editDialogOpen: false, selectedReward: null });
  
  const { data: reward, isLoading } = useGetRewardQuery(selectedReward || '', {
    skip: !selectedReward,
  });
  
  const [updateReward, { isLoading: isUpdating }] = useUpdateRewardMutation();
  
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RewardFormData>({
    resolver: zodResolver(rewardFormSchema) as Resolver<RewardFormData>,
    defaultValues: {
      name: '',
      description: '',
      pointAmount: 0,
      pointTypeId: '',
      categoryId: null,
      status: RewardStatus.PENDING,
      config: {
        url: '',
        method: RewardConfigHttpMethod.POST,
        header: {},
        metadata: {
          fields: [],
        },
      },
    },
  });

  useEffect(() => {
    if (reward) {
      reset({
        name: reward.name || '',
        description: reward.description || '',
        pointAmount: reward.pointAmount || 0,
        pointTypeId: reward.pointTypeId || '',
        categoryId: reward.categoryId || null,
        status: reward.status || RewardStatus.PENDING,
        config: reward.config ? {
          url: reward.config.url || '',
          method: reward.config.method || RewardConfigHttpMethod.POST,
          header: reward.config.header || {},
          metadata: reward.config.metadata ? {
            fields: reward.config.metadata.fields || [],
          } : {
            fields: [],
          },
        } : {
          url: '',
          method: RewardConfigHttpMethod.POST,
          header: {},
          metadata: {
            fields: [],
          },
        },
      });
      
    }
  }, [reward, reset]);

  const handleClose = () => {
    dispatch(closeEditRewardDialog());
    reset();
  };

  const onSubmit: SubmitHandler<RewardFormData> = async (data) => {
    if (!selectedReward) return;

    try {
      await updateReward({
        id: selectedReward,
        data,
      }).unwrap();
      
      toast.success('جایزه با موفقیت بروزرسانی شد');
      handleClose();
    } catch (error) {
      console.error('Error updating reward:', error);
      toast.error('خطا در بروزرسانی جایزه');
    }
  };

  return (
    <Dialog
      open={editDialogOpen}
      onClose={handleClose}
      maxWidth="md"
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
            borderColor: 'divider',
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
            ویرایش جایزه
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
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
              <CircularProgress size={32} />
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <BasicRewardInfo
                control={control}
                errors={errors}
                initialPointTypeId={reward?.pointTypeId || null}
                initialCategoryId={reward?.categoryId || null}
              />
              <RewardConfigSection control={control} errors={errors} />
            </Box>
          )}
        </DialogContent>
        
        <DialogActions 
          sx={{ 
            px: 3, 
            py: 2, 
            borderTop: 1, 
            borderColor: 'divider',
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

