// Campaign Status Enum
export type CampaignStatus = 
  | 'PENDING'
  | 'CHECK'
  | 'CHECKPAUSED'
  | 'ACTIVE'
  | 'PAUSED'
  | 'CANCELLED'
  | 'COMPLETED';

// Campaign Group Interface
export interface CampaignGroup {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

// Campaign Interface
export interface Campaign {
  id: string;
  title: string | null;
  description: string | null;
  status: CampaignStatus;
  startAtDate: string;
  endAtDate: string;
  isAutoCreated: boolean;
  suplayerId?: string | null;
  groupId?: string | null;
  group?: CampaignGroup | null;
  createdAt: string;
  updatedAt: string;
}

// Get Campaigns Request
export interface GetCampaignsRequest {
  title?: string;
  status?: CampaignStatus;
  suplayerId?: string;
  groupId?: string;
  startDateFrom?: string;
  startDateTo?: string;
  endDateFrom?: string;
  endDateTo?: string;
  page?: number;
  limit?: number;
}

// Get Campaigns Response
export interface GetCampaignsResponse {
  data: Campaign[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Create Campaign Request
export interface CreateCampaignRequest {
  title: string;
  description?: string;
  startAtDate: string; // ISO date string
  endAtDate: string; // ISO date string
  groupId?: string;
  suplayerId?: string;
  missionIds?: string[];
}

// Update Campaign Request
export interface UpdateCampaignRequest {
  title?: string;
  description?: string;
  startAtDate?: string; // ISO date string
  endAtDate?: string; // ISO date string
  groupId?: string;
  suplayerId?: string;
  missionIds?: string[];
}

// Update Campaign Status Request
export interface UpdateCampaignStatusRequest {
  status: CampaignStatus;
}

// Create Campaign Group Request
export interface CreateCampaignGroupRequest {
  title: string;
  description: string;
}

// Update Campaign Group Request
export interface UpdateCampaignGroupRequest {
  title?: string;
  description?: string;
}

