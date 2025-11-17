'use client';

import { useEffect, useState } from 'react';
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

export default function EditPointDialog() {
  const dispatch = useAppDispatch();
  const { editDialogOpen, selectedPoint } = useAppSelector((state) => state.points);
  
  const { data: point, isLoading } = useGetPointQuery(selectedPoint || '', {
    skip: !selectedPoint,
  });
  
  const [updatePoint, { isLoading: isUpdating }] = useUpdatePointMutation();
  
  const [formData, setFormData] = useState({
    title: '',
    value: 0,
    pointTypeId: '',
    isActive: true,
  });

  useEffect(() => {
    if (point) {
      setFormData({
        title: point.title || '',
        value: point.value || 0,
        pointTypeId: point.pointTypeId || '',
        isActive: point.isActive ?? true,
      });
    }
  }, [point]);

  const handleClose = () => {
    dispatch(closeEditPointDialog());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedPoint) return;

    try {
      await updatePoint({
        id: selectedPoint,
        data: {
          title: formData.title,
          value: formData.value,
          pointTypeId: formData.pointTypeId || undefined,
          isActive: formData.isActive,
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
      <form onSubmit={handleSubmit}>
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
              <TextField
                label="عنوان"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                fullWidth
                required
                size="small"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 1,
                  },
                }}
              />
              
              <TextField
                label="مقدار"
                type="number"
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: Number(e.target.value) })}
                fullWidth
                required
                size="small"
                inputProps={{ min: 0 }}
                
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 1,
                  },
                }}
              />
              
              <TextField
                label="نوع امتیاز"
                value={formData.pointTypeId}
                onChange={(e) => setFormData({ ...formData, pointTypeId: e.target.value })}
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
              
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    color="primary"
                  />
                }
                label="فعال"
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

