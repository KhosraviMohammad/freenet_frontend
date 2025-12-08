import { Action } from 'redux';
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
} from '@/store/types';

export interface OpenEditCampaignDialogAction extends Action<typeof OPEN_EDIT_CAMPAIGN_DIALOG> {
  payload: string; // campaign id
  [key: string]: unknown;
}

export interface CloseEditCampaignDialogAction extends Action<typeof CLOSE_EDIT_CAMPAIGN_DIALOG> {
  [key: string]: unknown;
}

export interface OpenCreateCampaignDialogAction extends Action<typeof OPEN_CREATE_CAMPAIGN_DIALOG> {
  [key: string]: unknown;
}

export interface CloseCreateCampaignDialogAction extends Action<typeof CLOSE_CREATE_CAMPAIGN_DIALOG> {
  [key: string]: unknown;
}

export interface OpenStatusChangeCampaignDialogAction extends Action<typeof OPEN_STATUS_CHANGE_CAMPAIGN_DIALOG> {
  payload: string; // campaign id
  [key: string]: unknown;
}

export interface CloseStatusChangeCampaignDialogAction extends Action<typeof CLOSE_STATUS_CHANGE_CAMPAIGN_DIALOG> {
  [key: string]: unknown;
}

export interface OpenPaymentCampaignDialogAction extends Action<typeof OPEN_PAYMENT_CAMPAIGN_DIALOG> {
  payload: string; // campaign id
  [key: string]: unknown;
}

export interface ClosePaymentCampaignDialogAction extends Action<typeof CLOSE_PAYMENT_CAMPAIGN_DIALOG> {
  [key: string]: unknown;
}

export interface OpenViewCampaignDialogAction extends Action<typeof OPEN_VIEW_CAMPAIGN_DIALOG> {
  payload: string; // campaign id
  [key: string]: unknown;
}

export interface CloseViewCampaignDialogAction extends Action<typeof CLOSE_VIEW_CAMPAIGN_DIALOG> {
  [key: string]: unknown;
}

export type CampaignsAction =
  | OpenEditCampaignDialogAction
  | CloseEditCampaignDialogAction
  | OpenCreateCampaignDialogAction
  | CloseCreateCampaignDialogAction
  | OpenStatusChangeCampaignDialogAction
  | CloseStatusChangeCampaignDialogAction
  | OpenPaymentCampaignDialogAction
  | ClosePaymentCampaignDialogAction
  | OpenViewCampaignDialogAction
  | CloseViewCampaignDialogAction;

export const openEditCampaignDialog = (campaignId: string): OpenEditCampaignDialogAction => ({
  type: OPEN_EDIT_CAMPAIGN_DIALOG,
  payload: campaignId,
});

export const closeEditCampaignDialog = (): CloseEditCampaignDialogAction => ({
  type: CLOSE_EDIT_CAMPAIGN_DIALOG,
});

export const openCreateCampaignDialog = (): OpenCreateCampaignDialogAction => ({
  type: OPEN_CREATE_CAMPAIGN_DIALOG,
});

export const closeCreateCampaignDialog = (): CloseCreateCampaignDialogAction => ({
  type: CLOSE_CREATE_CAMPAIGN_DIALOG,
});

export const openStatusChangeCampaignDialog = (campaignId: string): OpenStatusChangeCampaignDialogAction => ({
  type: OPEN_STATUS_CHANGE_CAMPAIGN_DIALOG,
  payload: campaignId,
});

export const closeStatusChangeCampaignDialog = (): CloseStatusChangeCampaignDialogAction => ({
  type: CLOSE_STATUS_CHANGE_CAMPAIGN_DIALOG,
});

export const openPaymentCampaignDialog = (campaignId: string): OpenPaymentCampaignDialogAction => ({
  type: OPEN_PAYMENT_CAMPAIGN_DIALOG,
  payload: campaignId,
});

export const closePaymentCampaignDialog = (): ClosePaymentCampaignDialogAction => ({
  type: CLOSE_PAYMENT_CAMPAIGN_DIALOG,
});

export const openViewCampaignDialog = (campaignId: string): OpenViewCampaignDialogAction => ({
  type: OPEN_VIEW_CAMPAIGN_DIALOG,
  payload: campaignId,
});

export const closeViewCampaignDialog = (): CloseViewCampaignDialogAction => ({
  type: CLOSE_VIEW_CAMPAIGN_DIALOG,
});

