export interface Category {
  id: number;
  name: string;
  type: 'income' | 'expense' | 'account';
  is_active: boolean;
  created_at: string;
}

export interface Transaction {
  id: number;
  category_id: number;
  category_name?: string;
  category_type?: string;
  amount: number;
  transaction_date: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface Summary {
  income: number;
  expense: number;
  balance: number;
}

export interface CashflowData {
  day: number;
  type: 'income' | 'expense';
  total: number;
}
