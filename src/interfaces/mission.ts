export interface MissionType {
  id: string;
  name: string;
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
  typeId: string;
  isRepetition: boolean;
  isMarketingSelection: boolean;
  userGroupIds: string[];
  isConditionable: boolean;
  missionConditionValue: number;
  missionOperationId: string;
  missionContextConditionId: string;
  isScheduling: boolean;
  startTime: string;
  endTime: string;
  isCampaigning: boolean;
  startAtDate: string;
  endAtDate: string;
}

export interface PriceDetails {
  basePrice: number;
  totalPrice: number;
}

export interface MissionPriceCalculationResponse {
  totalPrice: number;
  priceDetails: {
    DEFAULT: PriceDetails;
    REPETITION: PriceDetails;
    CONDITIONABLE: PriceDetails;
    MARKETING_SELECTION: PriceDetails;
    SCHEDULING: PriceDetails;
    CAMPAIGNING: PriceDetails;
  };
}
