export interface PointType {
  id: string;
  title: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Point {
  id: string;
  title: string;
  value: number;
  softDelete: boolean;
  isActive: boolean;
  pointTypeId: string;
  pointType: PointType;
  createdAt: string;
  updatedAt: string;
}

export interface GetPointsRequest {
  page?: number;
  limit?: number;
  search?: string;
  pointTypeId?: string;
  isActive?: boolean;
}

export interface GetPointsResponse {
  data: Point[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface GetPointTypesRequest {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
}

export interface GetPointTypesResponse {
  data: PointType[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

