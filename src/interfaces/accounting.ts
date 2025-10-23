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
