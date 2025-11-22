import { Action } from 'redux';
import {
  OPEN_CONFIRMATION_DIALOG,
  CLOSE_CONFIRMATION_DIALOG,
} from '@/store/types';

export interface OpenConfirmationDialogAction extends Action<typeof OPEN_CONFIRMATION_DIALOG> {
  payload: {
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel?: () => void;
  };
  [key: string]: unknown;
}

export interface CloseConfirmationDialogAction extends Action<typeof CLOSE_CONFIRMATION_DIALOG> {
  [key: string]: unknown;
}

export type ConfirmationDialogAction = OpenConfirmationDialogAction | CloseConfirmationDialogAction;

// Action creators
export const openConfirmationDialog = (
  title: string,
  message: string,
  onConfirm: () => void,
  onCancel?: () => void
): OpenConfirmationDialogAction => ({
  type: OPEN_CONFIRMATION_DIALOG,
  payload: {
    title,
    message,
    onConfirm,
    onCancel,
  },
});

export const closeConfirmationDialog = (): CloseConfirmationDialogAction => ({
  type: CLOSE_CONFIRMATION_DIALOG,
});

