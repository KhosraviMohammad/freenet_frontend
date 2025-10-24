import { apiClient } from './api';

class MissionService {
  async getMissions(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getMission(id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createMission(data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updateMission(id: string, data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deleteMission(id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const missionService = new MissionService();
export const { getMissions, getMission, createMission, updateMission, deleteMission } = missionService;
