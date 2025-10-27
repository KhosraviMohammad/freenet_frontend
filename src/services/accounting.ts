import { AccountingRecord, CreateAccountingRequest, UpdateAccountingRequest } from '@/interfaces';

class AccountingService {
  async getAccountingRecords(): Promise<AccountingRecord[]> {
    // empty for now
    return [] as AccountingRecord[];
  }

  async getAccountingRecord(_id: string): Promise<AccountingRecord> {
    // empty for now
    return {} as AccountingRecord;
  }

  async createAccountingRecord(_data: CreateAccountingRequest): Promise<AccountingRecord> {
    // empty for now
    return {} as AccountingRecord;
  }

  async updateAccountingRecord(_data: UpdateAccountingRequest): Promise<AccountingRecord> {
    // empty for now
    return {} as AccountingRecord;
  }

  async deleteAccountingRecord(_id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const accountingService = new AccountingService();
export const { getAccountingRecords, getAccountingRecord, createAccountingRecord, updateAccountingRecord, deleteAccountingRecord } = accountingService;