'use client';

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from '@mui/material';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { closeConfirmationDialog } from '@/store/actions';

export default function ConfirmationDialog() {
  const dispatch = useAppDispatch();
  const { open, title, message, onConfirm, onCancel } = useAppSelector(
    (state) => state.confirmationDialog
  );

  const handleClose = () => {
    if (onCancel) {
      onCancel();
    }
    dispatch(closeConfirmationDialog());
  };

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    }
    dispatch(closeConfirmationDialog());
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
        },
      }}
    >
      <DialogTitle sx={{ pb: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Typography component="span" variant="h6" fontWeight="bold">
          {title}
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Box>
          <Typography variant="body1" color="text.secondary">
            {message}
          </Typography>
        </Box>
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
          خیر
        </Button>
        <Button
          onClick={handleConfirm}
          variant="contained"
          sx={{
            bgcolor: '#dc2626',
            '&:hover': {
              bgcolor: '#b91c1c',
            },
          }}
        >
          بله
        </Button>
      </DialogActions>
    </Dialog>
  );
}

