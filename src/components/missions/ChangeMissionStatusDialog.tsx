'use client';

import { useState, useEffect } from 'react';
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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Alert,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { closeStatusChangeMissionDialog } from '@/store/actions';
import { useGetMissionQuery, useUpdateMissionStatusMutation } from '@/store/api/missions';
import { toast } from 'sonner';
import { getReadableError } from '@/utils/errors/appErrors';
import { SYSTEM_ERRORS } from '@/utils/errors/registry';
import { MissionStatus } from '@/interfaces/mission';
import {
  getStatusTransitionRequirements,
  getStatusTransitionReason,
} from '@/utils/mission-status-state-machine';
import { 
  STATUS_OPTIONS, 
  STATUS_COLORS, 
  getStatusLabel,
  getValidStatusTransitions,
} from '@/constants/missionStatus';

export default function ChangeMissionStatusDialog() {
  const dispatch = useAppDispatch();
  const { statusChangeDialogOpen, selectedMission } = useAppSelector((state) => state.missions);
  const [selectedStatus, setSelectedStatus] = useState<MissionStatus | ''>('');

  const { data: mission, isLoading: isLoadingMission } = useGetMissionQuery(selectedMission || '', {
    skip: !selectedMission,
  });

  const [updateMissionStatus, { isLoading: isUpdating }] = useUpdateMissionStatusMutation();

  // Reset selected status when mission changes
  useEffect(() => {
    if (mission) {
      setSelectedStatus('');
    }
  }, [mission]);

  // Reset when dialog closes
  useEffect(() => {
    if (!statusChangeDialogOpen) {
      setSelectedStatus('');
    }
  }, [statusChangeDialogOpen]);

  const handleClose = () => {
    dispatch(closeStatusChangeMissionDialog());
    setSelectedStatus('');
  };

  const handleSubmit = async () => {
    if (!selectedMission || !selectedStatus || !mission) return;

    const newStatus = selectedStatus as MissionStatus;

    // Validate transition using state machine
    const validTransitions = getValidStatusTransitions(mission.status);
    if (!validTransitions.includes(newStatus)) {
      toast.error(`تغییر وضعیت از "${getStatusLabel(mission.status)}" به "${getStatusLabel(newStatus)}" مجاز نیست`);
      return;
    }

    // Check requirements
    const requirements = getStatusTransitionRequirements(mission.status, newStatus);
    
    if (requirements.requiresPointId && !mission.pointId) {
      toast.error('برای تغییر وضعیت به "بررسی شده"، ماموریت باید دارای شناسه امتیاز باشد');
      return;
    }

    if (requirements.requiresSuplayerId && !mission.suplayerId) {
      toast.error('برای تغییر وضعیت به "بررسی شده"، ماموریت باید دارای شناسه ساپلایر باشد');
      return;
    }

    try {
      await updateMissionStatus({
        id: selectedMission,
        data: { status: newStatus },
      }).unwrap();
      
      const reason = getStatusTransitionReason(mission.status, newStatus);
      toast.success(reason || 'وضعیت ماموریت با موفقیت تغییر کرد');
      handleClose();
    } catch (error) {
      const errorMessage = getReadableError(error);
      toast.error(errorMessage || 'خطا در تغییر وضعیت ماموریت');
    }
  };


  if (!mission && !isLoadingMission) {
    return null;
  }

  const validTransitions = mission ? getValidStatusTransitions(mission.status) : [];
  const canChangeStatus = validTransitions.length > 0;

  return (
    <Dialog
      open={statusChangeDialogOpen}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
        },
      }}
    >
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
          تغییر وضعیت ماموریت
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
        {isLoadingMission ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress size={32} />
          </Box>
        ) : mission ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                ماموریت:
              </Typography>
              <Typography variant="body1" fontWeight="medium">
                {mission.title}
              </Typography>
            </Box>

            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                وضعیت فعلی:
              </Typography>
              <Box sx={{ display: 'inline-block' }}>
                <Box
                  sx={{
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 1,
                    bgcolor: `${STATUS_COLORS[mission.status]}.light`,
                    color: `${STATUS_COLORS[mission.status]}.main`,
                    display: 'inline-block',
                    fontWeight: 'medium',
                    fontSize: '0.875rem',
                  }}
                >
                  {getStatusLabel(mission.status)}
                </Box>
              </Box>
            </Box>

            {!canChangeStatus ? (
              <Alert severity="info">
                این ماموریت در وضعیت نهایی است و نمی‌توان وضعیت آن را تغییر داد.
              </Alert>
            ) : (
              <FormControl fullWidth error={!selectedStatus && false}>
                <InputLabel>وضعیت جدید *</InputLabel>
                <Select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as MissionStatus)}
                  label="وضعیت جدید *"
                  disabled={isUpdating}
                >
                  {validTransitions.map((status) => {
                    const option = STATUS_OPTIONS.find(opt => opt.value === status);
                    return option ? (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ) : null;
                  })}
                </Select>
                {!selectedStatus && (
                  <FormHelperText>لطفاً وضعیت جدید را انتخاب کنید</FormHelperText>
                )}
              </FormControl>
            )}
          </Box>
        ) : null}
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          py: 2,
          borderTop: 1,
          borderColor: 'divider',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <Button
          onClick={handleClose}
          variant="outlined"
          disabled={isUpdating}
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
        {canChangeStatus && (
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={!selectedStatus || isUpdating || isLoadingMission}
            sx={{
              bgcolor: '#800020',
              '&:hover': {
                bgcolor: '#600010',
              },
            }}
          >
            {isUpdating ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              'تغییر وضعیت'
            )}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}

