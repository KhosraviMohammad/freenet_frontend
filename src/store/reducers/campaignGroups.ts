import {
  OPEN_EDIT_CAMPAIGN_GROUP_DIALOG,
  CLOSE_EDIT_CAMPAIGN_GROUP_DIALOG,
  OPEN_CREATE_CAMPAIGN_GROUP_DIALOG,
  CLOSE_CREATE_CAMPAIGN_GROUP_DIALOG,
  CAMPAIGN_GROUPS_INITIAL_STATE,
} from '@/store/types';
import { CampaignGroupsAction } from '@/store/actions/campaignGroupsActions';

export const campaignGroupsReducer = (state = CAMPAIGN_GROUPS_INITIAL_STATE, action: CampaignGroupsAction) => {
  switch (action.type) {
    case OPEN_EDIT_CAMPAIGN_GROUP_DIALOG:
      return {
        ...state,
        editDialogOpen: true,
        selectedCampaignGroup: 'payload' in action ? action.payload : null,
      };

    case CLOSE_EDIT_CAMPAIGN_GROUP_DIALOG:
      return {
        ...state,
        editDialogOpen: false,
        selectedCampaignGroup: null,
      };

    case OPEN_CREATE_CAMPAIGN_GROUP_DIALOG:
      return {
        ...state,
        createDialogOpen: true,
      };

    case CLOSE_CREATE_CAMPAIGN_GROUP_DIALOG:
      return {
        ...state,
        createDialogOpen: false,
      };

    default:
      return state;
  }
};

export default campaignGroupsReducer;

