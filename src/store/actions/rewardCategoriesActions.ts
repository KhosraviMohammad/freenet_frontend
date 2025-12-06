import {
    OPEN_CREATE_REWARD_CATEGORY_DIALOG,
    CLOSE_CREATE_REWARD_CATEGORY_DIALOG,
    OPEN_EDIT_REWARD_CATEGORY_DIALOG,
    CLOSE_EDIT_REWARD_CATEGORY_DIALOG,
} from '@/store/types';

export type RewardCategoriesAction =
    | { type: typeof OPEN_CREATE_REWARD_CATEGORY_DIALOG }
    | { type: typeof CLOSE_CREATE_REWARD_CATEGORY_DIALOG }
    | { type: typeof OPEN_EDIT_REWARD_CATEGORY_DIALOG; payload: string }
    | { type: typeof CLOSE_EDIT_REWARD_CATEGORY_DIALOG };

export const openCreateRewardCategoryDialog = (): RewardCategoriesAction => ({
    type: OPEN_CREATE_REWARD_CATEGORY_DIALOG,
});

export const closeCreateRewardCategoryDialog = (): RewardCategoriesAction => ({
    type: CLOSE_CREATE_REWARD_CATEGORY_DIALOG,
});

export const openEditRewardCategoryDialog = (categoryId: string): RewardCategoriesAction => ({
    type: OPEN_EDIT_REWARD_CATEGORY_DIALOG,
    payload: categoryId,
});

export const closeEditRewardCategoryDialog = (): RewardCategoriesAction => ({
    type: CLOSE_EDIT_REWARD_CATEGORY_DIALOG,
});
