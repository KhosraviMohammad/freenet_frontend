import { apiClient } from './api';

class BalanceService {
  async getBalances(): Promise<unknown[]> {
    return apiClient.get<unknown[]>('/api/balance');
  }

  async getBalance(id: string): Promise<unknown> {
    return apiClient.get<unknown>(`/api/balance/${id}`);
  }

  async createBalance(data: unknown): Promise<unknown> {
    return apiClient.post<unknown>('/api/balance', data);
  }

  async updateBalance(id: string, data: unknown): Promise<unknown> {
    return apiClient.put<unknown>(`/api/balance/${id}`, data);
  }

  async deleteBalance(id: string): Promise<void> {
    return apiClient.delete<void>(`/api/balance/${id}`);
  }
}

export const balanceService = new BalanceService();
export const { getBalances, getBalance, createBalance, updateBalance, deleteBalance } = balanceService;
