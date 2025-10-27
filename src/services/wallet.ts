class WalletService {
  async getWallets(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getWallet(_id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createWallet(_data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updateWallet(_id: string, _data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deleteWallet(_id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const walletService = new WalletService();
export const { getWallets, getWallet, createWallet, updateWallet, deleteWallet } = walletService;
