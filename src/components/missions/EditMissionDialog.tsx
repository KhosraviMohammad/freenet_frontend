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
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { closeEditMissionDialog } from '@/store/actions';
import { useGetMissionQuery, useUpdateMissionMutation, useGetMissionConfigsQuery } from '@/store/api/missions';
import { toast } from 'sonner';
import { z } from 'zod';
import { SYSTEM_ERRORS } from '@/utils/errors/registry';
import { convertBusinessError, getReadableError } from '@/utils/errors/appErrors';
import SearchableAutocomplete from '@/components/global/SearchableAutocomplete';
import { MissionType } from '@/interfaces/mission';

// Schema for edit mission form
const editMissionFormSchema = z.object({
  title: z.string().min(3, 'عنوان باید حداقل 3 کاراکتر باشد').max(255, 'عنوان نمی‌تواند بیشتر از 255 کاراکتر باشد'),
  description: z.string().max(1024, 'توضیحات نمی‌تواند بیشتر از 1024 کاراکتر باشد').optional(),
  targetDescription: z.string().max(1024, 'توضیحات هدف نمی‌تواند بیشتر از 1024 کاراکتر باشد').optional(),
  typeId: z.string().min(1, 'نوع ماموریت الزامی است'),
  view: z.number().min(1, 'تعداد بازدید باید بیشتر از 0 باشد').optional(),
});

type EditMissionFormData = z.infer<typeof editMissionFormSchema>;

export default function EditMissionDialog() {
  const dispatch = useAppDispatch();
  const { editDialogOpen, selectedMission } = useAppSelector((state) => state.missions);

  const { data: mission, isLoading: isLoadingMission } = useGetMissionQuery(selectedMission || '', {
    skip: !selectedMission,
  });

  const [updateMission, { isLoading: isUpdating }] = useUpdateMissionMutation();
  const { data: missionConfigs, isLoading: loadingConfigs } = useGetMissionConfigsQuery();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditMissionFormData>({
    resolver: zodResolver(editMissionFormSchema),
    defaultValues: {
      title: '',
      description: '',
      targetDescription: '',
      typeId: '',
      view: 1,
    },
  });

  useEffect(() => {
    if (mission) {
      reset({
        title: mission.title || '',
        description: mission.description || '',
        targetDescription: mission.targetDescription || '',
        typeId: mission.typeId || '',
        view: mission.view || 1,
      });
    }
  }, [mission, reset]);

  const handleClose = () => {
    dispatch(closeEditMissionDialog());
    reset();
  };

  const onSubmit = async (data: EditMissionFormData) => {
    if (!selectedMission) return;

    try {
      await updateMission({
        id: selectedMission,
        data: {
          title: data.title,
          description: data.description,
          targetDescription: data.targetDescription,
          typeId: data.typeId,
          view: data.view,
        },
      }).unwrap();

      toast.success('ماموریت با موفقیت بروزرسانی شد');
      handleClose();
    } catch (error) {
      const errorMessage = getReadableError(error);
      toast.error(errorMessage || SYSTEM_ERRORS.UNKNOWN.message);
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
            ویرایش ماموریت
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
          {isLoadingMission ? (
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
                    label="عنوان *"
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
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 1,
                      },
                    }}
                  />
                )}
              />

              <Controller
                name="targetDescription"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="توضیحات هدف"
                    variant="outlined"
                    fullWidth
                    multiline
                    rows={3}
                    size="small"
                    error={!!errors.targetDescription}
                    helperText={errors.targetDescription?.message}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 1,
                      },
                    }}
                  />
                )}
              />

              <Controller
                name="typeId"
                control={control}
                render={({ field }) => {
                  // Create a wrapper function for useQuery
                  const useMissionTypesQuery = () => ({
                    data: { data: missionConfigs?.missionTypes || [] },
                    isLoading: loadingConfigs,
                    error: undefined,
                  });
                  
                  return (
                    <SearchableAutocomplete<MissionType>
                      useQuery={useMissionTypesQuery}
                      getOptionLabel={(option) => option.name || ''}
                      isOptionEqualToValue={(option, value) => option.id === value.id}
                      valueId={field.value ? field.value : null}
                      onChange={(newValue) => {
                        field.onChange(newValue ? newValue.id : '');
                      }}
                      label="نوع ماموریت *"
                      error={!!errors.typeId}
                      helperText={errors.typeId?.message}
                      searchPlaceholder="جستجوی نوع ماموریت..."
                      noOptionsText="نوع ماموریتی یافت نشد"
                      loadingText="در حال بارگذاری..."
                      limit={100}
                    />
                  );
                }}
              />

              <Controller
                name="view"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="تعداد بازدید"
                    variant="outlined"
                    type="number"
                    fullWidth
                    size="small"
                    inputProps={{ min: 1 }}
                    error={!!errors.view}
                    helperText={errors.view?.message}
                    onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : 1)}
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
            disabled={isUpdating || isLoadingMission}
            sx={{
              bgcolor: '#800020',
              '&:hover': {
                bgcolor: '#600010',
              },
            }}
          >
            {isLoadingMission || isUpdating ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              'ذخیره'
            )}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
