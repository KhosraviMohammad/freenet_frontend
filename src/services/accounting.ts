import { apiClient } from './api';
import { AccountingRecord, CreateAccountingRequest, UpdateAccountingRequest } from '@/interfaces';

class AccountingService {
  async getAccountingRecords(): Promise<AccountingRecord[]> {
    // empty for now
    return [] as AccountingRecord[];
  }

  async getAccountingRecord(id: string): Promise<AccountingRecord> {
    // empty for now
    return {} as AccountingRecord;
  }

  async createAccountingRecord(data: CreateAccountingRequest): Promise<AccountingRecord> {
    // empty for now
    return {} as AccountingRecord;
  }

  async updateAccountingRecord(data: UpdateAccountingRequest): Promise<AccountingRecord> {
    // empty for now
    return {} as AccountingRecord;
  }

  async deleteAccountingRecord(id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const accountingService = new AccountingService();
export const { getAccountingRecords, getAccountingRecord, createAccountingRecord, updateAccountingRecord, deleteAccountingRecord } = accountingService;