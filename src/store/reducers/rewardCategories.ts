import {
    OPEN_CREATE_REWARD_CATEGORY_DIALOG,
    CLOSE_CREATE_REWARD_CATEGORY_DIALOG,
    OPEN_EDIT_REWARD_CATEGORY_DIALOG,
    CLOSE_EDIT_REWARD_CATEGORY_DIALOG,
    REWARD_CATEGORIES_INITIAL_STATE,
} from '@/store/types';
import { RewardCategoriesAction } from '@/store/actions/rewardCategoriesActions';

export const rewardCategoriesReducer = (state = REWARD_CATEGORIES_INITIAL_STATE, action: RewardCategoriesAction) => {
    switch (action.type) {
        case OPEN_CREATE_REWARD_CATEGORY_DIALOG:
            return {
                ...state,
                createDialogOpen: true,
            };

        case CLOSE_CREATE_REWARD_CATEGORY_DIALOG:
            return {
                ...state,
                createDialogOpen: false,
            };

        case OPEN_EDIT_REWARD_CATEGORY_DIALOG:
            return {
                ...state,
                editDialogOpen: true,
                selectedRewardCategory: action.payload,
            };

        case CLOSE_EDIT_REWARD_CATEGORY_DIALOG:
            return {
                ...state,
                editDialogOpen: false,
                selectedRewardCategory: null,
            };

        default:
            return state;
    }
};

export default rewardCategoriesReducer;
