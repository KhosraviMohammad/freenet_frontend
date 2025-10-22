import { apiClient } from './api';

class MissionService {
  async getMissions(): Promise<unknown[]> {
    return apiClient.get<unknown[]>('/api/mission');
  }

  async getMission(id: string): Promise<unknown> {
    return apiClient.get<unknown>(`/api/mission/${id}`);
  }

  async createMission(data: unknown): Promise<unknown> {
    return apiClient.post<unknown>('/api/mission', data);
  }

  async updateMission(id: string, data: unknown): Promise<unknown> {
    return apiClient.put<unknown>(`/api/mission/${id}`, data);
  }

  async deleteMission(id: string): Promise<void> {
    return apiClient.delete<void>(`/api/mission/${id}`);
  }
}

export const missionService = new MissionService();
export const { getMissions, getMission, createMission, updateMission, deleteMission } = missionService;
