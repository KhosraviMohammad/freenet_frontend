'use client';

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
import { closeCreateRewardDialog } from '@/store/actions';
import { useCreateRewardMutation } from '@/store/api/rewards';
import { toast } from 'sonner';
import { rewardFormSchema, type RewardFormData, RewardConfigHttpMethod, RewardStatus } from '@/schemas/reward';
import BasicRewardInfo from './BasicRewardInfo';
import RewardConfigSection from './RewardConfigSection';

export default function CreateRewardDialog() {
  const dispatch = useAppDispatch();
  const { createDialogOpen } = useAppSelector((state) => state.rewards || { createDialogOpen: false });
  
  const [createReward, { isLoading: isCreating }] = useCreateRewardMutation();
  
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

  const handleClose = () => {
    dispatch(closeCreateRewardDialog());
    reset();
  };

  const onSubmit: SubmitHandler<RewardFormData> = async (data) => {
    try {
      await createReward(data).unwrap();
      toast.success('جایزه با موفقیت ایجاد شد');
      handleClose();
    } catch (error) {
      console.error('Error creating reward:', error);
      toast.error('خطا در ایجاد جایزه');
    }
  };

  return (
    <Dialog
      open={createDialogOpen}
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
            افزودن جایزه جدید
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
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <BasicRewardInfo control={control} errors={errors} />
            <RewardConfigSection control={control} errors={errors} />
          </Box>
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

