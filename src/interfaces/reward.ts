export enum RewardStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
}

export enum RewardConfigHttpMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  PATCH = 'PATCH',
  DELETE = 'DELETE',
  HEAD = 'HEAD',
  OPTIONS = 'OPTIONS',
}

export enum RewardConfigMetadataField {
  TEXT = 'TEXT',
  NUMBER = 'NUMBER',
}

export interface RewardConfigField {
  type: RewardConfigMetadataField;
  name: string;
  value?: string | null;
  label?: string | null;
  isHidden?: boolean;
  placeholder?: string | null;
}

export interface RewardConfigMetadata {
  fields: RewardConfigField[];
}

export interface RewardConfig {
  header?: Record<string, string>;
  url: string;
  method: RewardConfigHttpMethod;
  metadata?: RewardConfigMetadata;
}

export interface RewardCategory {
  id: string;
  name: string;
  description?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Reward {
  id: string;
  name: string;
  description?: string;
  pointAmount: number;
  pointTypeId: string;
  categoryId?: string | null;
  category?: RewardCategory | null;
  status: RewardStatus;
  softDelete: boolean;
  createdAt: string;
  updatedAt: string;
  config?: RewardConfig;
}

export interface GetRewardsRequest {
  page?: number;
  limit?: number;
  search?: string;
}

export interface GetRewardsResponse {
  data: Reward[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CreateRewardRequest {
  name: string;
  description?: string;
  pointAmount: number;
  pointTypeId: string;
  categoryId?: string;
  status?: RewardStatus;
  config: RewardConfig;
}

export interface UpdateRewardRequest {
  name?: string;
  description?: string;
  pointAmount?: number;
  pointTypeId?: string;
  categoryId?: string;
  status?: RewardStatus;
  config?: RewardConfig;
}

export interface GetRewardCategoriesRequest {
  page?: number;
  limit?: number;
  search?: string;
}

export interface GetRewardCategoriesResponse {
  data: RewardCategory[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateRewardCategoryRequest {
  name: string;
  description?: string;
}

export interface UpdateRewardCategoryRequest {
  name?: string;
  description?: string;
}


