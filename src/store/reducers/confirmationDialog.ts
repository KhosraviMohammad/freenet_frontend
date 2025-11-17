import {
  OPEN_CONFIRMATION_DIALOG,
  CLOSE_CONFIRMATION_DIALOG,
  CONFIRMATION_DIALOG_INITIAL_STATE,
} from '@/store/types';
import { ConfirmationDialogAction } from '@/store/actions/confirmationDialogActions';

export const confirmationDialogReducer = (
  state = CONFIRMATION_DIALOG_INITIAL_STATE,
  action: ConfirmationDialogAction
) => {
  switch (action.type) {
    case OPEN_CONFIRMATION_DIALOG:
      return {
        ...state,
        open: true,
        title: 'payload' in action ? action.payload.title : '',
        message: 'payload' in action ? action.payload.message : '',
        onConfirm: 'payload' in action ? action.payload.onConfirm : null,
        onCancel: 'payload' in action ? action.payload.onCancel || null : null,
      };

    case CLOSE_CONFIRMATION_DIALOG:
      return {
        ...state,
        open: false,
        title: '',
        message: '',
        onConfirm: null,
        onCancel: null,
      };

    default:
      return state;
  }
};

export default confirmationDialogReducer;

