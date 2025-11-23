import { Action } from 'redux';
import {
  OPEN_EDIT_CAMPAIGN_GROUP_DIALOG,
  CLOSE_EDIT_CAMPAIGN_GROUP_DIALOG,
  OPEN_CREATE_CAMPAIGN_GROUP_DIALOG,
  CLOSE_CREATE_CAMPAIGN_GROUP_DIALOG,
} from '@/store/types';

export interface OpenEditCampaignGroupDialogAction extends Action<typeof OPEN_EDIT_CAMPAIGN_GROUP_DIALOG> {
  payload: string; // campaign group id
  [key: string]: unknown;
}

export interface CloseEditCampaignGroupDialogAction extends Action<typeof CLOSE_EDIT_CAMPAIGN_GROUP_DIALOG> {
  [key: string]: unknown;
}

export interface OpenCreateCampaignGroupDialogAction extends Action<typeof OPEN_CREATE_CAMPAIGN_GROUP_DIALOG> {
  [key: string]: unknown;
}

export interface CloseCreateCampaignGroupDialogAction extends Action<typeof CLOSE_CREATE_CAMPAIGN_GROUP_DIALOG> {
  [key: string]: unknown;
}

export type CampaignGroupsAction = 
  | OpenEditCampaignGroupDialogAction 
  | CloseEditCampaignGroupDialogAction
  | OpenCreateCampaignGroupDialogAction
  | CloseCreateCampaignGroupDialogAction;

// Action creators
export const openEditCampaignGroupDialog = (campaignGroupId: string): OpenEditCampaignGroupDialogAction => ({
  type: OPEN_EDIT_CAMPAIGN_GROUP_DIALOG,
  payload: campaignGroupId,
});

export const closeEditCampaignGroupDialog = (): CloseEditCampaignGroupDialogAction => ({
  type: CLOSE_EDIT_CAMPAIGN_GROUP_DIALOG,
});

export const openCreateCampaignGroupDialog = (): OpenCreateCampaignGroupDialogAction => ({
  type: OPEN_CREATE_CAMPAIGN_GROUP_DIALOG,
});

export const closeCreateCampaignGroupDialog = (): CloseCreateCampaignGroupDialogAction => ({
  type: CLOSE_CREATE_CAMPAIGN_GROUP_DIALOG,
});

