// Store types and interfaces
// Example:
// export interface AuthState {
//   user: User | null;
//   token: string | null;
//   isAuthenticated: boolean;
// }

// Placeholder - add your types here
// StoreState can be extended when needed
export type StoreState = Record<string, unknown>;

// Header types
export interface HeaderState {
  title: string | null;
}

export const HEADER_INITIAL_STATE: HeaderState = {
  title: null,
};

// Header action types
export const SET_HEADER_TITLE = 'SET_HEADER_TITLE';
export const CLEAR_HEADER = 'CLEAR_HEADER';

// Points types
export interface PointsState {
  editDialogOpen: boolean;
  createDialogOpen: boolean;
  selectedPoint: string | null;
}

export const POINTS_INITIAL_STATE: PointsState = {
  editDialogOpen: false,
  createDialogOpen: false,
  selectedPoint: null,
};

// Points action types
export const OPEN_EDIT_POINT_DIALOG = 'OPEN_EDIT_POINT_DIALOG';
export const CLOSE_EDIT_POINT_DIALOG = 'CLOSE_EDIT_POINT_DIALOG';
export const OPEN_CREATE_POINT_DIALOG = 'OPEN_CREATE_POINT_DIALOG';
export const CLOSE_CREATE_POINT_DIALOG = 'CLOSE_CREATE_POINT_DIALOG';

// Point types types
export interface PointTypesState {
  editDialogOpen: boolean;
  createDialogOpen: boolean;
  selectedPointType: string | null;
}

export const POINT_TYPES_INITIAL_STATE: PointTypesState = {
  editDialogOpen: false,
  createDialogOpen: false,
  selectedPointType: null,
};

// Point types action types
export const OPEN_EDIT_POINT_TYPE_DIALOG = 'OPEN_EDIT_POINT_TYPE_DIALOG';
export const CLOSE_EDIT_POINT_TYPE_DIALOG = 'CLOSE_EDIT_POINT_TYPE_DIALOG';
export const OPEN_CREATE_POINT_TYPE_DIALOG = 'OPEN_CREATE_POINT_TYPE_DIALOG';
export const CLOSE_CREATE_POINT_TYPE_DIALOG = 'CLOSE_CREATE_POINT_TYPE_DIALOG';

// Confirmation dialog types
export interface ConfirmationDialogState {
  open: boolean;
  title: string;
  message: string;
  onConfirm: (() => void) | null;
  onCancel: (() => void) | null;
}

export const CONFIRMATION_DIALOG_INITIAL_STATE: ConfirmationDialogState = {
  open: false,
  title: '',
  message: '',
  onConfirm: null,
  onCancel: null,
};

// Confirmation dialog action types
export const OPEN_CONFIRMATION_DIALOG = 'OPEN_CONFIRMATION_DIALOG';
export const CLOSE_CONFIRMATION_DIALOG = 'CLOSE_CONFIRMATION_DIALOG';

// Auth types
export interface AuthState {
  access_token: string | null;
  refresh_token: string | null;
  isAuthenticated: boolean;
  user_permissions: string[];
  user_role: string | null;
  user_id: string | null;
}

export const AUTH_INITIAL_STATE: AuthState = {
  access_token: null,
  refresh_token: null,
  isAuthenticated: false,
  user_permissions: [],
  user_role: null,
  user_id: null,
};

// Auth action types
export const SET_AUTH_TOKENS = 'SET_AUTH_TOKENS';
export const SET_AUTH_USER_DATA = 'SET_AUTH_USER_DATA';
export const CLEAR_AUTH = 'CLEAR_AUTH';

// Rewards types
export interface RewardsState {
  editDialogOpen: boolean;
  createDialogOpen: boolean;
  selectedReward: string | null;
}

export const REWARDS_INITIAL_STATE: RewardsState = {
  editDialogOpen: false,
  createDialogOpen: false,
  selectedReward: null,
};

// Rewards action types
export const OPEN_EDIT_REWARD_DIALOG = 'OPEN_EDIT_REWARD_DIALOG';
export const CLOSE_EDIT_REWARD_DIALOG = 'CLOSE_EDIT_REWARD_DIALOG';
export const OPEN_CREATE_REWARD_DIALOG = 'OPEN_CREATE_REWARD_DIALOG';
export const CLOSE_CREATE_REWARD_DIALOG = 'CLOSE_CREATE_REWARD_DIALOG';

// Reward Categories types
export interface RewardCategoriesState {
  editDialogOpen: boolean;
  createDialogOpen: boolean;
  selectedRewardCategory: string | null;
}

export const REWARD_CATEGORIES_INITIAL_STATE: RewardCategoriesState = {
  editDialogOpen: false,
  createDialogOpen: false,
  selectedRewardCategory: null,
};

// Reward Categories action types
export const OPEN_EDIT_REWARD_CATEGORY_DIALOG = 'OPEN_EDIT_REWARD_CATEGORY_DIALOG';
export const CLOSE_EDIT_REWARD_CATEGORY_DIALOG = 'CLOSE_EDIT_REWARD_CATEGORY_DIALOG';
export const OPEN_CREATE_REWARD_CATEGORY_DIALOG = 'OPEN_CREATE_REWARD_CATEGORY_DIALOG';
export const CLOSE_CREATE_REWARD_CATEGORY_DIALOG = 'CLOSE_CREATE_REWARD_CATEGORY_DIALOG';

// Missions types
export interface MissionsState {
  editDialogOpen: boolean;
  createDialogOpen: boolean;
  statusChangeDialogOpen: boolean;
  selectedMission: string | null;
}

export const MISSIONS_INITIAL_STATE: MissionsState = {
  editDialogOpen: false,
  createDialogOpen: false,
  statusChangeDialogOpen: false,
  selectedMission: null,
};

// Missions action types
export const OPEN_EDIT_MISSION_DIALOG = 'OPEN_EDIT_MISSION_DIALOG';
export const CLOSE_EDIT_MISSION_DIALOG = 'CLOSE_EDIT_MISSION_DIALOG';
export const OPEN_CREATE_MISSION_DIALOG = 'OPEN_CREATE_MISSION_DIALOG';
export const CLOSE_CREATE_MISSION_DIALOG = 'CLOSE_CREATE_MISSION_DIALOG';
export const OPEN_STATUS_CHANGE_MISSION_DIALOG = 'OPEN_STATUS_CHANGE_MISSION_DIALOG';
export const CLOSE_STATUS_CHANGE_MISSION_DIALOG = 'CLOSE_STATUS_CHANGE_MISSION_DIALOG';

// Campaigns types
export interface CampaignsState {
  editDialogOpen: boolean;
  createDialogOpen: boolean;
  statusChangeDialogOpen: boolean;
  paymentDialogOpen: boolean;
  viewDialogOpen: boolean;
  selectedCampaign: string | null;
}

export const CAMPAIGNS_INITIAL_STATE: CampaignsState = {
  editDialogOpen: false,
  createDialogOpen: false,
  statusChangeDialogOpen: false,
  paymentDialogOpen: false,
  viewDialogOpen: false,
  selectedCampaign: null,
};

// Campaigns action types
export const OPEN_EDIT_CAMPAIGN_DIALOG = 'OPEN_EDIT_CAMPAIGN_DIALOG';
export const CLOSE_EDIT_CAMPAIGN_DIALOG = 'CLOSE_EDIT_CAMPAIGN_DIALOG';
export const OPEN_CREATE_CAMPAIGN_DIALOG = 'OPEN_CREATE_CAMPAIGN_DIALOG';
export const CLOSE_CREATE_CAMPAIGN_DIALOG = 'CLOSE_CREATE_CAMPAIGN_DIALOG';
export const OPEN_STATUS_CHANGE_CAMPAIGN_DIALOG = 'OPEN_STATUS_CHANGE_CAMPAIGN_DIALOG';
export const CLOSE_STATUS_CHANGE_CAMPAIGN_DIALOG = 'CLOSE_STATUS_CHANGE_CAMPAIGN_DIALOG';
export const OPEN_PAYMENT_CAMPAIGN_DIALOG = 'OPEN_PAYMENT_CAMPAIGN_DIALOG';
export const CLOSE_PAYMENT_CAMPAIGN_DIALOG = 'CLOSE_PAYMENT_CAMPAIGN_DIALOG';
export const OPEN_VIEW_CAMPAIGN_DIALOG = 'OPEN_VIEW_CAMPAIGN_DIALOG';
export const CLOSE_VIEW_CAMPAIGN_DIALOG = 'CLOSE_VIEW_CAMPAIGN_DIALOG';

// Campaign Groups types
export interface CampaignGroupsState {
  editDialogOpen: boolean;
  createDialogOpen: boolean;
  selectedCampaignGroup: string | null;
}

export const CAMPAIGN_GROUPS_INITIAL_STATE: CampaignGroupsState = {
  editDialogOpen: false,
  createDialogOpen: false,
  selectedCampaignGroup: null,
};

// Campaign Groups action types
export const OPEN_EDIT_CAMPAIGN_GROUP_DIALOG = 'OPEN_EDIT_CAMPAIGN_GROUP_DIALOG';
export const CLOSE_EDIT_CAMPAIGN_GROUP_DIALOG = 'CLOSE_EDIT_CAMPAIGN_GROUP_DIALOG';
export const OPEN_CREATE_CAMPAIGN_GROUP_DIALOG = 'OPEN_CREATE_CAMPAIGN_GROUP_DIALOG';
export const CLOSE_CREATE_CAMPAIGN_GROUP_DIALOG = 'CLOSE_CREATE_CAMPAIGN_GROUP_DIALOG';

