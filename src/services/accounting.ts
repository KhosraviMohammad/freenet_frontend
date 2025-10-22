import { apiClient } from './api';

// Accounting interfaces
export interface AccountingRecord {
  id: string;
  amount: number;
  description: string;
  date: string;
  type: 'income' | 'expense';
  category: string;
}

export interface CreateAccountingRequest {
  amount: number;
  description: string;
  date: string;
  type: 'income' | 'expense';
  category: string;
}

export interface UpdateAccountingRequest extends Partial<CreateAccountingRequest> {
  id: string;
}

class AccountingService {
  async getAccountingRecords(): Promise<AccountingRecord[]> {
    return apiClient.get<AccountingRecord[]>('/api/accounting');
  }

  async getAccountingRecord(id: string): Promise<AccountingRecord> {
    return apiClient.get<AccountingRecord>(`/api/accounting/${id}`);
  }

  async createAccountingRecord(data: CreateAccountingRequest): Promise<AccountingRecord> {
    return apiClient.post<AccountingRecord>('/api/accounting', data);
  }

  async updateAccountingRecord(data: UpdateAccountingRequest): Promise<AccountingRecord> {
    return apiClient.put<AccountingRecord>(`/api/accounting/${data.id}`, data);
  }

  async deleteAccountingRecord(id: string): Promise<void> {
    return apiClient.delete<void>(`/api/accounting/${id}`);
  }
}

export const accountingService = new AccountingService();
export const { getAccountingRecords, getAccountingRecord, createAccountingRecord, updateAccountingRecord, deleteAccountingRecord } = accountingService;