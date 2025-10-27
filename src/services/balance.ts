class BalanceService {
  async getBalances(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getBalance(_id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createBalance(_data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updateBalance(_id: string, _data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deleteBalance(_id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const balanceService = new BalanceService();
export const { getBalances, getBalance, createBalance, updateBalance, deleteBalance } = balanceService;
