import {
  OPEN_EDIT_CAMPAIGN_DIALOG,
  CLOSE_EDIT_CAMPAIGN_DIALOG,
  OPEN_CREATE_CAMPAIGN_DIALOG,
  CLOSE_CREATE_CAMPAIGN_DIALOG,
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

    default:
      return state;
  }
};

export default campaignsReducer;

