import { apiClient } from './api';
import { MissionConfigResponse, MissionConfigsResponse, MissionPriceCalculationRequest, MissionPriceCalculationResponse } from '@/interfaces';

class MissionService {
  // Mission configuration methods
  async getMissionConfig(missionTypeId: string): Promise<MissionConfigResponse> {
    return apiClient.get<MissionConfigResponse>(`/missions/config/${missionTypeId}`);
  }

  async getMissionConfigs(): Promise<MissionConfigsResponse> {
    return apiClient.get<MissionConfigsResponse>('/missions/config');
  }

  async calculateMissionPrice(data: MissionPriceCalculationRequest): Promise<MissionPriceCalculationResponse> {
    return apiClient.post<MissionPriceCalculationResponse>('/missions/calc-price', data);
  }

  // Legacy methods (keeping for backward compatibility)
  async getMissions(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async getMission(_id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async createMission(_data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async updateMission(_id: string, _data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async deleteMission(_id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const missionService = new MissionService();
export const { getMissionConfig, getMissionConfigs, calculateMissionPrice, getMissions, getMission, createMission, updateMission, deleteMission } = missionService;
