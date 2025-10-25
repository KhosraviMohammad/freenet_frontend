import { apiClient } from './api';

class WalletService {
  async getWallets(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getWallet(id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createWallet(data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updateWallet(id: string, data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deleteWallet(id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const walletService = new WalletService();
export const { getWallets, getWallet, createWallet, updateWallet, deleteWallet } = walletService;
