// Export all action creators here
// Example:
// export * from './auth';
// export * from './user';

// Placeholder - add your actions here
export const placeholderAction = () => ({ type: 'PLACEHOLDER' });

// Header actions
export { setHeaderTitle, clearHeader } from './headerActions';

// Points actions
export {
  openEditPointDialog,
  closeEditPointDialog,
  openCreatePointDialog,
  closeCreatePointDialog,
} from './pointsActions';

// Point types actions
export {
  openEditPointTypeDialog,
  closeEditPointTypeDialog,
  openCreatePointTypeDialog,
  closeCreatePointTypeDialog,
} from './pointTypesActions';

// Confirmation dialog actions
export { openConfirmationDialog, closeConfirmationDialog } from './confirmationDialogActions';

// Auth actions
export { setAuthTokens, setAuthUserData, clearAuth } from './authActions';

// Rewards actions
export {
  openCreateRewardDialog,
  closeCreateRewardDialog,
  openEditRewardDialog,
  closeEditRewardDialog,
} from './rewardsActions';

// Reward Categories actions
export {
  openCreateRewardCategoryDialog,
  closeCreateRewardCategoryDialog,
  openEditRewardCategoryDialog,
  closeEditRewardCategoryDialog,
} from './rewardCategoriesActions';

// Missions actions
export {
  openEditMissionDialog,
  closeEditMissionDialog,
  openCreateMissionDialog,
  closeCreateMissionDialog,
  openStatusChangeMissionDialog,
  closeStatusChangeMissionDialog,
} from './missionsActions';

// Campaigns actions
export {
  openEditCampaignDialog,
  closeEditCampaignDialog,
  openCreateCampaignDialog,
  closeCreateCampaignDialog,
  openStatusChangeCampaignDialog,
  closeStatusChangeCampaignDialog,
  openPaymentCampaignDialog,
  closePaymentCampaignDialog,
} from './campaignsActions';

// Campaign Groups actions
export {
  openEditCampaignGroupDialog,
  closeEditCampaignGroupDialog,
  openCreateCampaignGroupDialog,
  closeCreateCampaignGroupDialog,
} from './campaignGroupsActions';

