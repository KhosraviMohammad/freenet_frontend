import { apiClient } from './api';

class BalanceService {
  async getBalances(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getBalance(id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createBalance(data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updateBalance(id: string, data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deleteBalance(id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const balanceService = new BalanceService();
export const { getBalances, getBalance, createBalance, updateBalance, deleteBalance } = balanceService;
