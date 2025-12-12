// Mission Status Enum
export type MissionStatus = 
  | 'PENDING'
  | 'CHECKING'
  | 'CHECKING_PAUSED'
  | 'CHECKED'
  | 'PAUSED'
  | 'COMPLETED'
  | 'CANCELLED';

export interface MissionType {
  id: string;
  name: string;
  contentType?: string;
}

export interface MissionOperation {
  id: string;
  name: string;
  alias: string;
  type: string;
  extra: Record<string, unknown>;
}

export interface MissionContextCondition {
  id: string;
  name: string;
  alias: string;
  condition: string;
  type: string;
  operation: MissionOperation[];
}

export interface MissionConfigResponse {
  missionType: MissionType;
  missionContextConditions: MissionContextCondition[];
}

export interface MissionTargetType {
  id: string;
  name: string;
}

export interface MissionConfigPrice {
  id: string;
  type: string;
  value: number;
}

export interface MissionConfigsResponse {
  missionTypes: MissionType[];
  missionTargetTypes: MissionTargetType[];
  missionConfigPrices: MissionConfigPrice[];
}

export interface MissionPriceCalculationRequest {
  typeId?: string;
  isRepetition?: boolean;
  isMarketingSelection?: boolean;
  userGroupIds?: string[];
  isConditionable?: boolean;
  missionConditionValue?: number;
  missionOperationId?: string;
  missionContextConditionId?: string;
  isScheduling?: boolean;
  startTime?: string;
  endTime?: string;
  isDefault?: boolean;
  view?: number;
  missionId?: string;
}

export interface PriceDetails {
  basePrice: number;
  totalPrice: number;
}

export interface MissionPriceCalculationResponse {
  totalPrice: number;
  priceDetails: Record<string, PriceDetails>;
}

// Media Interface
export interface MissionMedia {
  id?: string;
  name: string;
  source: string;
  metaType: string;
}

// User Group Interface
export interface MissionUserGroup {
  id: string;
  userGroupId: string;
}

// Config Price Detail Interface
export interface MissionConfigPriceDetail {
  id: string;
  value: number;
  missionConfigPrice: {
    id: string;
    type: string;
  };
}

// Mission Interface
export interface Mission {
  id: string;
  title: string;
  description?: string;
  targetDescription?: string;
  view?: number;
  startTime?: string;
  endTime?: string;
  status: MissionStatus;
  typeId: string | null;
  missionTargetTypeId?: string | null;
  suplayerId?: string;
  pointId?: string | null;
  budget?: number | null;
  createdAt: string;
  updatedAt: string;
  softDelete: boolean;
  missionClonedId?: string | null;
  type?: MissionType | null;
  missionTargetType?: MissionTargetType | null;
  media?: MissionMedia | null;
  userGroups?: MissionUserGroup[];
  configPrices?: MissionConfigPriceDetail[];
}

// Create Mission Request
export interface CreateMissionRequest {
  title: string;
  description?: string;
  targetDescription?: string;
  typeId: string;
  missionTargetTypeId?: string;
  suplayerId?: string;
  pointId?: string;
  isRepetition?: boolean;
  isMarketingSelection?: boolean;
  userGroupIds?: string[];
  isConditionable?: boolean;
  missionConditionValue?: number;
  missionOperationId?: string;
  missionContextConditionId?: string;
  isScheduling?: boolean;
  startTime?: string;
  endTime?: string;
  isDefault?: boolean;
  view?: number;
  media?: {
    name: string;
    source: string;
    metaType: string;
  };
}

// Update Mission Request (same as create but all optional)
export type UpdateMissionRequest = Partial<CreateMissionRequest>;

// Update Mission Status Request
export interface UpdateMissionStatusRequest {
  status: MissionStatus;
}

// Get Missions List Request (query params)
export interface GetMissionsRequest {
  title?: string;
  status?: MissionStatus;
  missionTypeId?: string;
  campaignId?: string;
  suplayerId?: string;
  userId?: string;
  canDoMission?: boolean;
  userGroupIds?: string[];
  createdAtFrom?: string;
  createdAtTo?: string;
  ids?: string[];
  page?: number;
  limit?: number;
}

// Get Missions List Response
export interface GetMissionsResponse {
  data: Mission[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Complete Mission By User Request
export interface CompleteMissionByUserRequest {
  missionId: string;
  userId: string;
}

// Complete Mission By User Response
export interface UserMission {
  id: string;
  missionId: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

// Get Mission Config Response
export interface GetMissionConfigResponse {
  isRepetition: boolean;
  isMarketingSelection: boolean;
  userGroupIds: string[];
  isConditionable: boolean;
  missionConditionValue?: number;
  missionOperationId?: string;
  missionContextConditionId?: string;
  isScheduling: boolean;
  startTime?: string;
  endTime?: string;
  isDefault: boolean;
  view?: number;
  typeId: string;
}
