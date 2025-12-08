import {
  OPEN_EDIT_CAMPAIGN_DIALOG,
  CLOSE_EDIT_CAMPAIGN_DIALOG,
  OPEN_CREATE_CAMPAIGN_DIALOG,
  CLOSE_CREATE_CAMPAIGN_DIALOG,
  OPEN_STATUS_CHANGE_CAMPAIGN_DIALOG,
  CLOSE_STATUS_CHANGE_CAMPAIGN_DIALOG,
  OPEN_PAYMENT_CAMPAIGN_DIALOG,
  CLOSE_PAYMENT_CAMPAIGN_DIALOG,
  OPEN_VIEW_CAMPAIGN_DIALOG,
  CLOSE_VIEW_CAMPAIGN_DIALOG,
  CAMPAIGNS_INITIAL_STATE,
} from '@/store/types';
import { CampaignsAction } from '@/store/actions/campaignsActions';

export const campaignsReducer = (state = CAMPAIGNS_INITIAL_STATE, action: CampaignsAction) => {
  switch (action.type) {
    case OPEN_EDIT_CAMPAIGN_DIALOG:
      return {
        ...state,
        editDialogOpen: true,
        selectedCampaign: 'payload' in action ? action.payload : null,
      };

    case CLOSE_EDIT_CAMPAIGN_DIALOG:
      return {
        ...state,
        editDialogOpen: false,
        selectedCampaign: null,
      };

    case OPEN_CREATE_CAMPAIGN_DIALOG:
      return {
        ...state,
        createDialogOpen: true,
      };

    case CLOSE_CREATE_CAMPAIGN_DIALOG:
      return {
        ...state,
        createDialogOpen: false,
      };

    case OPEN_STATUS_CHANGE_CAMPAIGN_DIALOG:
      return {
        ...state,
        statusChangeDialogOpen: true,
        selectedCampaign: 'payload' in action ? action.payload : null,
      };

    case CLOSE_STATUS_CHANGE_CAMPAIGN_DIALOG:
      return {
        ...state,
        statusChangeDialogOpen: false,
        selectedCampaign: null,
      };

    case OPEN_PAYMENT_CAMPAIGN_DIALOG:
      return {
        ...state,
        paymentDialogOpen: true,
        selectedCampaign: 'payload' in action ? action.payload : null,
      };

    case CLOSE_PAYMENT_CAMPAIGN_DIALOG:
      return {
        ...state,
        paymentDialogOpen: false,
        // Don't clear selectedCampaign here to avoid conflicts with other dialogs
        // It will be cleared when another dialog opens or when explicitly needed
      };

    case OPEN_VIEW_CAMPAIGN_DIALOG:
      return {
        ...state,
        viewDialogOpen: true,
        selectedCampaign: 'payload' in action ? action.payload : null,
      };

    case CLOSE_VIEW_CAMPAIGN_DIALOG:
      return {
        ...state,
        viewDialogOpen: false,
        selectedCampaign: null,
      };

    default:
      return state;
  }
};

export default campaignsReducer;

