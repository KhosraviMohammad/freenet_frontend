import { apiClient } from './api';
import {
  MissionConfigResponse,
  MissionConfigsResponse,
  MissionPriceCalculationRequest,
  MissionPriceCalculationResponse,
  Mission,
  GetMissionsRequest,
  GetMissionsResponse,
  CreateMissionRequest,
  UpdateMissionRequest,
  UpdateMissionStatusRequest,
  CompleteMissionByUserRequest,
  UserMission,
  GetMissionConfigResponse,
} from '@/interfaces';

const prefix = '/api/mission';

class MissionService {
  // Mission configuration methods
  async getMissionConfig(missionTypeId: string): Promise<MissionConfigResponse> {
    return apiClient.get<MissionConfigResponse>(`${prefix}/missions/config/${missionTypeId}`);
  }

  async getMissionConfigs(): Promise<MissionConfigsResponse> {
    return apiClient.get<MissionConfigsResponse>(`${prefix}/missions/config`);
  }

  async calculateMissionPrice(data: MissionPriceCalculationRequest): Promise<MissionPriceCalculationResponse> {
    return apiClient.post<MissionPriceCalculationResponse>(`${prefix}/missions/calc-price`, data);
  }

  // CRUD operations
  async getMissions(params?: GetMissionsRequest): Promise<GetMissionsResponse> {
    const queryParams = new URLSearchParams();
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            value.forEach(v => queryParams.append(key, String(v)));
          } else {
            queryParams.append(key, String(value));
          }
        }
      });
    }

    const queryString = queryParams.toString();
    const url = queryString ? `${prefix}/missions?${queryString}` : `${prefix}/missions`;
    
    return apiClient.get<GetMissionsResponse>(url);
  }

  async getMission(id: string): Promise<Mission> {
    return apiClient.get<Mission>(`${prefix}/missions/${id}`);
  }

  async createMission(data: CreateMissionRequest): Promise<Mission> {
    return apiClient.post<Mission>(`${prefix}/missions`, data);
  }

  async updateMission(id: string, data: UpdateMissionRequest): Promise<Mission> {
    return apiClient.patch<Mission>(`${prefix}/missions/${id}`, data);
  }

  async deleteMission(id: string): Promise<Mission> {
    return apiClient.delete<Mission>(`${prefix}/missions/${id}`);
  }

  async updateMissionStatus(id: string, data: UpdateMissionStatusRequest): Promise<Mission> {
    return apiClient.patch<Mission>(`${prefix}/missions/${id}/status`, data);
  }

  async getCompletedMissionsByUser(params?: GetMissionsRequest): Promise<GetMissionsResponse> {
    const queryParams = new URLSearchParams();
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            value.forEach(v => queryParams.append(key, String(v)));
          } else {
            queryParams.append(key, String(value));
          }
        }
      });
    }

    const queryString = queryParams.toString();
    const url = queryString ? `${prefix}/missions/completed-by-user?${queryString}` : `${prefix}/missions/completed-by-user`;
    
    return apiClient.get<GetMissionsResponse>(url);
  }

  async completeMissionByUser(data: CompleteMissionByUserRequest): Promise<UserMission> {
    return apiClient.post<UserMission>(`${prefix}/missions/complete-by-user`, data);
  }

  async getMissionConfigById(id: string): Promise<GetMissionConfigResponse> {
    return apiClient.get<GetMissionConfigResponse>(`${prefix}/missions/${id}/config`);
  }
}

export const missionService = new MissionService();
