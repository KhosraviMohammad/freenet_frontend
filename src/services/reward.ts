import { apiClient } from './api';

class RewardService {
  async getRewards(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getReward(id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createReward(data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updateReward(id: string, data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deleteReward(id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const rewardService = new RewardService();
export const { getRewards, getReward, createReward, updateReward, deleteReward } = rewardService;
