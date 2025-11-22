import {
  OPEN_CREATE_REWARD_DIALOG,
  CLOSE_CREATE_REWARD_DIALOG,
  OPEN_EDIT_REWARD_DIALOG,
  CLOSE_EDIT_REWARD_DIALOG,
  REWARDS_INITIAL_STATE,
} from '@/store/types';
import { RewardsAction } from '@/store/actions/rewardsActions';

export const rewardsReducer = (state = REWARDS_INITIAL_STATE, action: RewardsAction) => {
  switch (action.type) {
    case OPEN_CREATE_REWARD_DIALOG:
      return {
        ...state,
        createDialogOpen: true,
      };

    case CLOSE_CREATE_REWARD_DIALOG:
      return {
        ...state,
        createDialogOpen: false,
      };

    case OPEN_EDIT_REWARD_DIALOG:
      return {
        ...state,
        editDialogOpen: true,
        selectedReward: action.payload,
      };

    case CLOSE_EDIT_REWARD_DIALOG:
      return {
        ...state,
        editDialogOpen: false,
        selectedReward: null,
      };

    default:
      return state;
  }
};

export default rewardsReducer;

