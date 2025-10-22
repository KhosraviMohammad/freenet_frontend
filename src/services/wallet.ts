import { apiClient } from './api';

class WalletService {
  async getWallets(): Promise<unknown[]> {
    return apiClient.get<unknown[]>('/api/wallet');
  }

  async getWallet(id: string): Promise<unknown> {
    return apiClient.get<unknown>(`/api/wallet/${id}`);
  }

  async createWallet(data: unknown): Promise<unknown> {
    return apiClient.post<unknown>('/api/wallet', data);
  }

  async updateWallet(id: string, data: unknown): Promise<unknown> {
    return apiClient.put<unknown>(`/api/wallet/${id}`, data);
  }

  async deleteWallet(id: string): Promise<void> {
    return apiClient.delete<void>(`/api/wallet/${id}`);
  }
}

export const walletService = new WalletService();
export const { getWallets, getWallet, createWallet, updateWallet, deleteWallet } = walletService;
