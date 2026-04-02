import api from './api';

export interface Transaction {
  id: string;
  date: string;
  source: 'Telebirr' | 'CBE' | 'Cash';
  item_name?: string;
  motif: string;
  amount: number;
  type: 'INCOME' | 'EXPENSE';
  category?: string;
  vat_applicable: boolean;
  receipt_hash?: string;
  has_file: boolean;
  file_type?: 'PDF' | 'JPG';
  file_url?: string;
  created_at: string;
}

export interface TransactionFilters {
  type?: 'INCOME' | 'EXPENSE';
  source?: string;
  from?: string;
  to?: string;
  search?: string;
}

export interface CreateTransactionPayload {
  date: string;
  source: 'Telebirr' | 'CBE' | 'Cash';
  item_name?: string;
  motif: string;
  amount: number;
  type: 'INCOME' | 'EXPENSE';
  category?: string;
  vat_applicable?: boolean;
}

export const transactionService = {
  getAll: async (filters?: TransactionFilters) => {
    const { data } = await api.get('/transactions', { params: filters });
    return data.data as {
      transactions: Transaction[];
      summary: {
        totalIncome: number;
        totalExpense: number;
        balance: number;
        count: number;
      };
    };
  },

  create: async (payload: CreateTransactionPayload) => {
    const { data } = await api.post('/transactions', payload);
    return data.data as Transaction;
  },

  update: async (id: string, payload: Partial<CreateTransactionPayload>) => {
    const { data } = await api.put(`/transactions/${id}`, payload);
    return data.data as Transaction;
  },

  delete: async (id: string) => {
    await api.delete(`/transactions/${id}`);
  },
};