'use client';

import { useForm, Controller, type SubmitHandler, type Resolver } from 'react-hook-form';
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
  Autocomplete,
  Box,
  CircularProgress,
  Typography,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { closeCreatePointDialog } from '@/store/actions';
import { useCreatePointMutation } from '@/store/api/points/points';
import { useGetPointTypesQuery } from '@/store/api/pointTypes';
import { toast } from 'sonner';
import { createPointFormSchema, type CreatePointFormData } from '@/schemas/createPoint';
import { convertBusinessError, getReadableError } from '@/utils/errors/appErrors';
import { SYSTEM_ERRORS } from '@/utils/errors/registry';
import { POINT_ERRORS } from '@/store/api/points/errors';
import { useEffect } from 'react';



export default function CreatePointDialog() {
  const dispatch = useAppDispatch();
  const { createDialogOpen } = useAppSelector((state) => state.points);
  
  const [createPoint, { isLoading: isCreating }] = useCreatePointMutation();
  const pointTypesStateQuery = useGetPointTypesQuery({ limit: 20 });
  const pointTypes = pointTypesStateQuery.data?.data ?? [];
  
  useEffect(() => {
    if (pointTypesStateQuery.error) {
      const errorMessage = getReadableError(pointTypesStateQuery.error);
      toast.error(errorMessage || SYSTEM_ERRORS.UNKNOWN.message);
    }
  }, [pointTypesStateQuery.error]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreatePointFormData>({
    resolver: zodResolver(createPointFormSchema) as Resolver<CreatePointFormData>,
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

  const onSubmit: SubmitHandler<CreatePointFormData> = async (data) => {
    try {
      await createPoint({
        title: data.title,
        value: data.value,
        pointTypeId: data.pointTypeId,
        isActive: data.isActive,
      }).unwrap();
      
      toast.success('امتیاز با موفقیت ایجاد شد');
      handleClose();
    } catch (error) {
      const errorData = convertBusinessError(error, POINT_ERRORS);
      const errorMessage = getReadableError(errorData || error);
      toast.error(errorMessage || SYSTEM_ERRORS.UNKNOWN.message);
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
            افزودن امتیاز جدید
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
                <Autocomplete
                  options={pointTypes}
                  getOptionLabel={(option) => option.title || ''}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  value={pointTypes.find(pt => pt.id === field.value) || null}
                  onChange={(_, newValue) => {
                    field.onChange(newValue?.id || '');
                  }}
                  fullWidth
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="نوع امتیاز"
                      variant="outlined"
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
                  noOptionsText="نوع امتیازی یافت نشد"
                  loadingText="در حال بارگذاری..."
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

