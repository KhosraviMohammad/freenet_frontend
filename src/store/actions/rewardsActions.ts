import {
  OPEN_CREATE_REWARD_DIALOG,
  CLOSE_CREATE_REWARD_DIALOG,
  OPEN_EDIT_REWARD_DIALOG,
  CLOSE_EDIT_REWARD_DIALOG,
} from '@/store/types';

export type RewardsAction =
  | { type: typeof OPEN_CREATE_REWARD_DIALOG }
  | { type: typeof CLOSE_CREATE_REWARD_DIALOG }
  | { type: typeof OPEN_EDIT_REWARD_DIALOG; payload: string }
  | { type: typeof CLOSE_EDIT_REWARD_DIALOG };

export const openCreateRewardDialog = (): RewardsAction => ({
  type: OPEN_CREATE_REWARD_DIALOG,
});

export const closeCreateRewardDialog = (): RewardsAction => ({
  type: CLOSE_CREATE_REWARD_DIALOG,
});

export const openEditRewardDialog = (rewardId: string): RewardsAction => ({
  type: OPEN_EDIT_REWARD_DIALOG,
  payload: rewardId,
});

export const closeEditRewardDialog = (): RewardsAction => ({
  type: CLOSE_EDIT_REWARD_DIALOG,
});

