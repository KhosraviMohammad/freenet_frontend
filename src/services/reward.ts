class RewardService {
  async getRewards(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getReward(_id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createReward(_data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updateReward(_id: string, _data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deleteReward(_id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const rewardService = new RewardService();
export const { getRewards, getReward, createReward, updateReward, deleteReward } = rewardService;
