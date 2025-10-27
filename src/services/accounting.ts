import { AccountingRecord, CreateAccountingRequest, UpdateAccountingRequest } from '@/interfaces';

class AccountingService {
  async getAccountingRecords(): Promise<AccountingRecord[]> {
    // empty for now
    return [] as AccountingRecord[];
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async getAccountingRecord(_id: string): Promise<AccountingRecord> {
    // empty for now
    return {} as AccountingRecord;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async createAccountingRecord(_data: CreateAccountingRequest): Promise<AccountingRecord> {
    // empty for now
    return {} as AccountingRecord;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async updateAccountingRecord(_data: UpdateAccountingRequest): Promise<AccountingRecord> {
    // empty for now
    return {} as AccountingRecord;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async deleteAccountingRecord(_id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const accountingService = new AccountingService();
export const { getAccountingRecords, getAccountingRecord, createAccountingRecord, updateAccountingRecord, deleteAccountingRecord } = accountingService;