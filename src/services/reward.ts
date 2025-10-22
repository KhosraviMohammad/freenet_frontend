import { apiClient } from './api';

class RewardService {
  async getRewards(): Promise<unknown[]> {
    return apiClient.get<unknown[]>('/api/reward');
  }

  async getReward(id: string): Promise<unknown> {
    return apiClient.get<unknown>(`/api/reward/${id}`);
  }

  async createReward(data: unknown): Promise<unknown> {
    return apiClient.post<unknown>('/api/reward', data);
  }

  async updateReward(id: string, data: unknown): Promise<unknown> {
    return apiClient.put<unknown>(`/api/reward/${id}`, data);
  }

  async deleteReward(id: string): Promise<void> {
    return apiClient.delete<void>(`/api/reward/${id}`);
  }
}

export const rewardService = new RewardService();
export const { getRewards, getReward, createReward, updateReward, deleteReward } = rewardService;
